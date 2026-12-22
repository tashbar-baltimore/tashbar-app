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
/* Z-READ 2026-12-22: rebuilt against the faults Meir found in r7-2 (MONDAY START HERE, section 3). SHAPE (TEACH-PRACTICE-DEEPEN
   1b, a game follows: The Word Tower floor R8-2): warm-up, ONE walk through the story in its order (Watch me then Together:
   1 who said it, to whom, and why then; 2 his words in plain words; 3 why it matters: in 1492 it came true), a short try of 6,
   the check on a NEW story and a new quote (CK, The Early Friday), never the taught one (gr-unit.js C.short).
   Fixes: the quote is now IN the story (CH[4], his answer to the angry king), so "Who said it?" is read, not guessed
   (REV-RD78 SHOULD); "that" is asked about in quote marks (REV-RD78 MUST); seven copy taps gone ("What was his job? Tap"). */

var So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var RT = 'Who\'s right?', TK = 'Can it be taken, or truly his?';
var BINS = ['can be taken', 'truly his'];
var Q = '<b>\u201cThis is what I gave to tzedakah. Only that is truly mine. Everything else, the king can take any day.\u201d</b>';
/* the story he is taught on; the quote is his answer in CH[4] */
var CH = [
  'Don Yitzchak Abarbanel was the treasurer of the king of Spain. He was wise, and he was very rich.',
  'Some ministers were jealous of him. They told the king that Don Yitzchak was hiding his money.',
  'The king asked him for a list of everything he owned. Don Yitzchak handed him a short list with a small sum.',
  'The king grew angry. Everyone knew Don Yitzchak had houses, fields and gold. Why was the sum so small?',
  'Don Yitzchak answered the king: \u201cThis is what I gave to tzedakah. Only that is truly mine. Everything else, the king can take any day.\u201d',
  'The king was quiet. He saw that Don Yitzchak was not hiding anything. He was counting a different kind of riches.',
  'In 1492, on Tisha b\'Av, the Jews had to leave Spain. Don Yitzchak left his houses, his fields and his gold behind.',
  'But his mitzvos went with him. What he gave to tzedakah was still truly his.'
];
/* a new story and a new quote for the check */
var CQ = '<b>\u201cThe store is my work for six days. Shabbos is my gift. I never sell a gift.\u201d</b>';
var CK = [
  'Reb Aryeh had a store on Main Street. Every Friday he closed it early, even in busy weeks.',
  'A man asked Reb Aryeh why he lost so many sales on Friday afternoons.',
  'Reb Aryeh answered the man: \u201cThe store is my work for six days. Shabbos is my gift. I never sell a gift.\u201d',
  'One Friday a big buyer came at two o\'clock. Reb Aryeh closed the door anyway and went home.',
  'On Sunday, the buyer came back. He said he wanted to buy from a man who keeps his word.'
];
var PIC = '/pics/m2-cut-coin-stack.webp', ALT = 'A short neat stack of gold coins';
GRU({
  id: 'rd-r8-2', code: 'RDG.L08.02', game: { game: 'word-tower', skill: 'RDG.L08.02' }, shufPicks: true, short: true,
  grower: { label: 'Quote card', slots: 24 },
  scene: { pic: PIC, alt: ALT },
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
  /* one walk through the story, in its order */
  teach: [
    { label: 'whose words', title: 'Step 1: whose words, and why then?', text: '\u201cOnly that is truly mine.\u201d', marks: true,
      steps: [['The king is angry: why is the sum so small? Don Yitzchak answers him.', [], 'hA'], ['Quote marks hold <b>his exact words</b>.', [0, 7], 'hB'], ['Who said it: <b>Don Yitzchak</b>. To whom: <b>the king</b>.', [], 'hA']],
      end: 'Step 1: who said it, to whom, and what made him say it.' },
    { label: 'plain words', title: 'Step 2: say it in plain words', text: 'Only that is truly mine.',
      steps: [['<b>that</b> points back: what he gave to tzedakah.', [1], 'hD'], ['<b>truly mine</b>: no one can take it away.', [3, 4], 'hA'], ['Plain words: only my tzedakah can never be taken.', [], 'hA']],
      end: 'Step 2: say the quote in your own plain words.' },
    { label: 'why it matters', title: 'Step 3: why does it matter?', text: 'In 1492 he lost his gold but kept his mitzvos.',
      steps: [['Later, the Jews leave Spain. He loses <b>his gold</b>.', [3, 4, 5], 'hB'], ['But he <b>kept his mitzvos</b>. His words came true.', [7, 8, 9], 'hA']],
      end: 'Step 3: a quote matters when it teaches, or comes true later.' }
  ],
  we: [
    P('Who said these words, and to whom?', CH[4], ['Don Yitzchak, to the king', 'the king, to Don Yitzchak', 'a minister, to the king'], 0, 'Step 1: <b>Don Yitzchak</b> answered <b>the king</b>.', { hint: 'Step 1: read the words just before the quote.' }),
    So(TK, BINS, [['his houses', 0], ['the tzedakah he gave', 1], ['his gold', 0], ['his mitzvos', 1]], 'Can be taken: <b>houses, gold</b>. Truly his: <b>tzedakah, mitzvos</b>.', { hint: 'Step 2: could the king take it?' }),
    W(RT, 'Why does the quote matter?', ['Yehuda', 'It came true when he had to leave Spain.'], ['Naftali', 'It has the word king in it.'], 0, 'Yehuda sees it: in 1492 he lost his gold, but <b>his tzedakah went with him</b>.', { c: ['Chaim', 'It made the king laugh.'], hint: 'Step 3: what happened in 1492?', pay: 'Yehuda saw it come true!' })
  ],
  levels: ['Level 1: whose words', 'Level 2: The Short List', 'Level 3: why it matters'],
  L1: [
    P('Who said it?', 'Zeidy smiled at Moshe and said, \u201cA kind word costs nothing.\u201d', ['Zeidy', 'Moshe', 'no one'], 0, 'The words come after <b>Zeidy</b> ... said.'),
    P('What does it mean in plain words?', 'Zeidy smiled at Moshe and said, \u201cA kind word costs nothing.\u201d', ['Being kind is free, so give it.', 'Words cost a lot of money in a store.', 'Moshe should stop talking.'], 0, 'Costs nothing: <b>being kind is free</b>.'),
    So('Does it mean the same as the quote?', ['same meaning', 'not what he meant'], [['What I gave away is still mine.', 0], ['Hide your gold so the king cannot find it.', 1], ['Tzedakah you give stays with you.', 0], ['A rich man must give the king his gold.', 1]], 'Same meaning: <b>what you give stays yours</b>. He never said to hide gold or give it to the king.', { show: '<p class="spsent">' + Q + '</p>' }),
    So('Why does the quote matter?', ['true', 'not true'], [['It came true in 1492.', 0], ['It made the king give him more gold.', 1], ['It teaches what lasts.', 0], ['It shows he hid his gold.', 1]], 'True: <b>it came true, and it teaches what lasts</b>. The king gave no gold, and nothing was hidden.', { show: '<p class="spsent">' + CH[5] + ' ' + CH[6] + ' ' + CH[7] + '</p>' })
  ],
  L2: [
    So(TK, BINS, [['his fields', 0], ['his mitzvos', 1], ['his gold', 0], ['what he gave to tzedakah', 1]], 'Can be taken: <b>fields, gold</b>. Truly his: <b>mitzvos, tzedakah</b>.'),
    P('Why did the king grow angry?', CH[3], ['The sum was too small for so rich a man.', 'Don Yitzchak was late for work.', 'The ministers laughed at him.'], 0, 'He had houses, fields and gold: <b>the sum was too small</b>.'),
    P('What does \u201cthat\u201d mean in the quote?', Q, ['what he gave to tzedakah', 'the king\u2019s gold', 'the ministers who were jealous of him'], 0, '<b>That</b> = what he gave to tzedakah.'),
    W(RT, 'What does the quote mean in plain words?', ['Binyamin', 'What you give to tzedakah stays yours.'], ['Chaim', 'Kings take all the money.'], 0, 'Binyamin says it plainly: <b>what you give stays yours</b>.', { c: ['Dovid', 'He hid his gold well.'] })
  ],
  L3: [
    F('Tap everything the king could take.', ['his houses', 'his mitzvos', 'his fields', 'his tzedakah'], ['his houses', 'his fields'], 'The king could take <b>houses and fields</b>. Mitzvos and tzedakah are truly his.'),
    P('How did the quote come true?', CH[6] + ' ' + CH[7], ['His gold stayed in Spain, but his tzedakah went with him.', 'He kept all his houses, fields and gold.', 'The king came with him.'], 0, 'His gold stayed in Spain. <b>His tzedakah went with him.</b>'),
    P('Why was the king quiet?', CH[5], ['He saw Don Yitzchak was not hiding anything.', 'He was tired after a long day of work at the palace.', 'He did not hear the answer.'], 0, 'The quote showed him: <b>nothing was hidden</b>.'),
    P('What does the quote teach us?', '', ['What you give stays yours.', 'Count all of your gold every single day.', 'Never write a list.'], 0, 'The lesson: <b>what you give stays yours</b>.'),
    So(TK, BINS, [['a big house', 0], ['a kind deed', 1], ['a bag of coins', 0], ['the tzedakah you gave', 1]], 'Can be taken: <b>a house, coins</b>. Truly yours: <b>a kind deed, tzedakah</b>.')
  ],
  check: [
    So('His work, or his gift?', ['his work', 'his gift'], [['the store', 0], ['Shabbos', 1], ['six days of selling', 0], ['the time he gives to Shabbos', 1]], 'His work: <b>the store, six days</b>. His gift: <b>Shabbos</b>.', { show: '<p class="spsent">' + CQ + '</p>' }),
    F('Tap what means the same as the quote.', ['He will not trade Shabbos for money.', 'He gives gifts to his buyers.', 'He keeps Shabbos even when it costs him.', 'He sells on Friday nights.'], ['He will not trade Shabbos for money.', 'He keeps Shabbos even when it costs him.'], 'Same meaning: <b>Shabbos is not for sale</b>, even when it costs him.', { show: '<p class="spsent">' + CQ + '</p>' }),
    F('Tap what shows he lived by his words.', ['He closed the door at two o\u2019clock.', 'He closed early every Friday.', 'A man asked him a question.', 'The store is on Main Street.'], ['He closed the door at two o\u2019clock.', 'He closed early every Friday.'], 'He did what he said: <b>he closed for Shabbos</b>, even for a big buyer.', { show: '<p class="spsent">' + CK[0] + ' ' + CK[3] + '</p>' }),
    F('Tap the words Reb Aryeh says.', ['Shabbos is my gift', 'He loses sales on Friday', 'The store is my work for six days', 'He wants a man who keeps his word'], ['Shabbos is my gift', 'The store is my work for six days'], 'Reb Aryeh says: <b>the store is my work, Shabbos is my gift</b>. The man asks about sales. The buyer wants a man who keeps his word.', { show: '<p class="spsent">' + CK[1] + ' ' + CK[2] + ' ' + CK[4] + '</p>' }),
    P('Who said these words?', CK[2], ['Reb Aryeh', 'the big buyer', 'a man on Main Street'], 0, 'Read before the quote: <b>Reb Aryeh</b> answered.'),
    P('Whom was Reb Aryeh answering?', CK[1] + ' ' + CK[2], ['a man who asked about his sales', 'the big buyer on Sunday', 'his own son at home'], 0, 'A man asked why he lost sales: <b>Reb Aryeh answered him</b>.'),
    P('What does \u201cgift\u201d mean in the quote?', CQ, ['Shabbos', 'a present in a box', 'the store on Main Street'], 0, 'Shabbos is my gift: <b>gift = Shabbos</b>.'),
    P('What does the quote mean in plain words?', CQ, ['He will not trade Shabbos for money.', 'He gives presents to buyers every Friday afternoon.', 'He sells gifts in his store.'], 0, 'I never sell a gift: <b>he will not trade Shabbos for money</b>.'),
    W(RT, 'Why does the quote matter in the story?', ['Tzvi Hirsch', 'He kept his words, and the buyer came back.'], ['Avrumi', 'It tells where the store is.'], 0, 'Tzvi Hirsch sees it: he lived by it, and it <b>earned the buyer\u2019s trust</b>.', { c: ['Naftali', 'It shows the buyer was late.'] }),
    P('Why did the buyer come back?', CK[4], ['He wanted a man who keeps his word.', 'He forgot his hat in the store on Friday.', 'The store had a big sale on Sunday.'], 0, 'He said it: <b>a man who keeps his word</b>.'),
    P('What do quote marks show?', '', ['a person\u2019s exact words', 'the title of a story', 'a hard word'], 0, 'Quote marks hold <b>exact words</b>.'),
    P('How do you explain a quote?', '', ['Who said it, plain words, why it matters.', 'Copy it out twice and then learn it by heart.', 'Find the longest word.'], 0, '<b>Who said it, what it means, why it matters.</b>')
  ],
  done: { say: 'I can explain a quote!', pic: PIC, alt: ALT,
    made: 'My quote card', home: 'Ask someone at home for a saying they love. What does it mean? Why does it matter?' }
});
