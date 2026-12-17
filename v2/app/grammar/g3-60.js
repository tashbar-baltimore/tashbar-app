/* v2/app/grammar/g3-60.js: Grammar Level 3, Lesson 60: Contraction or possessive pronoun (GRAM.L03.46).
   SOURCE: skill and order from her Grade 3 grammar book (lessons 79-80). Our own sentences.
   The rules taught: it's = it is, they're = they are, you're = you are (two words joined). its, their, your tell whose (no apostrophe).
   The test: say the two words in the blank. If it is / they are / you are makes sense, use the apostrophe word.
   Break-tested: there is not a pronoun and is never a choice; 'Which one is spelled right?' is never asked (every choice is a real
   word, MISTAKES 69): the ask is 'Which word fits?'; it's = it has (it's been) is never used.
   Two-right test: every blank is pinned by the sentence itself (a noun right after it: its/their/your; a verb word or -ing or an
   adjective right after it: it's/they're/you're); the third choice (it, they, you) is wrong English in every blank here.
   Who's right?: Tzvi Hirsch (we), Avrumi (L2), Yehuda (check).
   Builds on: Level 3, Lesson 57 (possessive pronouns) and Lesson 59 (contractions). Story: Shmuli's Story (g2-story). Seat 3L. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; }, fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var WW = 'Which word fits?', TC = 'Tap every contraction.', FB = 'Fix it. Build it.', RT = 'Which one is right? Who\'s right?';
var BINS = ['two words joined', 'tells whose', 'noun'];
GRU({
  id: 'gr-g3-60', code: 'GRAM.L03.46', shufPicks: true, game: { game: 'switch-yard', skill: 'GRAM.L03.46' },
  alt: {},
  skill: 'I can pick it\'s or its.',
  builds: 'Level 3, Lesson 59: contractions with pronouns',
  photos: [['/pics/g2-story-c1p2.webp', 'Eli, Shmuli, Dov and Shaul write on lined paper at their desks while Hop peeks from a bookshelf'], ['/pics/g2-story-c2p4.webp', 'Shmuli sits up on his bed with one finger raised and a bright idea as Hop looks up'], ['/pics/g2-story-c3p1.webp', 'Shmuli and Shaul color a sunny picture of a school bus, trees and a house while Hop peeks out']],
  hook: { label: 'Shmuli\'s book', title: '<em>It\'s</em> or <em>its</em>?',
    pic: '/pics/g2-story-c1p1.webp', alt: 'Rabbi Gold smiles and holds up a big blank book to his class of boys while Hop sits on a shelf',
    pair: [{ text: '<b>It\'s</b> a big book.' }, { text: 'The book lost <b>its</b> cover.' }], point: 'It\'s means it is. Its tells whose.',
    lines: ['<b>Rabbi Gold held up a blank book.</b>', '"It\'s your turn to write!"', 'Today: it\'s or its.'] },
  hookb: P(WW, S('___ a big blank book.'), ['Its', 'It\'s', 'Your'], 1, 'It is a big book: <b>It\'s</b>.', { pay: 'It\'s!' }),
  warm: [
    P('Which contraction fits?', S('___ in class. (We are)'), ['We\'re', 'We\'ll', 'We\'ve'], 0, 'We are: <b>We\'re</b>.'),
    P('Which word fits?', S('The boys opened ___ books. (They own them.)'), ['them', 'their', 'they\'re'], 1, 'They own them: <b>their</b> books.')
  ],
  teach: [
    { label: 'it\'s', title: 'Say <em>it is</em>.', text: 'It\'s a good book. It is a good book.',
      steps: [['Look at <b>it\'s</b>.', [0], 'hA'], ['Say <b>it is</b>. It makes sense: use it\'s.', [5, 6], 'hD']],
      end: 'If it is makes sense, write it\'s.' },
    { label: 'its', title: '<em>Its</em> tells whose.', text: 'The book lost its cover.',
      steps: [['Say it is: lost it is cover? <b>No.</b>', [3], 'hA'], ['<b>Its cover</b>: the book\'s cover.', [3, 4], 'hD']],
      end: 'Its, their, your tell whose. No apostrophe.' },
    { label: 'they\'re', title: 'They\'re or <em>their</em>?', text: 'They\'re writing. Their pencils are sharp.',
      steps: [['<b>They\'re</b> writing: they are writing.', [0, 1], 'hA'], ['<b>Their</b> pencils: whose pencils.', [3, 4], 'hD']],
      end: 'They\'re = they are. Their tells whose.' }
  ],
  we: [
    P(WW, S('The bunny hid ___ nose in the basket.'), ['it\'s', 'its', 'you\'re'], 1, 'It is nose? No. Whose nose: <b>its</b>.', { hint: 'Say it is in the blank.' }),
    W(RT, S('Rabbi Gold says, "___ a good writer, Shmuli."'), ['Chaim', 'Your. It is about Shmuli.'], ['Naftali', 'You. It is short.'], 2, 'You are a good writer: <b>You\'re</b>.', { c: ['Tzvi Hirsch', 'You\'re. You are a good writer.'], hint: 'Say you are in the blank.', pay: 'Tzvi Hirsch got it!' }),
    T('It\'s a story. Its pages are white.', ['It\'s'], TC, 'It is: <b>It\'s</b>. Its pages: whose pages.', { hint: 'Which one means it is?' }),
    B('They\'re writing books.', FB, 'They are writing: <b>They\'re writing books.</b>', ['their'], { show: fixit('Their writing books.'), hint: 'Say they are in the blank.' })
  ],
  levels: ['Level 1: find it', 'Level 2: pick the word', 'Level 3: fix it'],
  L1: [
    T('You\'re next. Your page is blank.', ['You\'re'], TC, 'You are: <b>You\'re</b>. Your page: whose page.'),
    So('Sort the words.', BINS, [['it\'s', 0], ['you\'re', 0], ['its', 1], ['their', 1], ['book', 2], ['page', 2]], 'Two words joined: <b>it\'s, you\'re</b>. Tells whose: <b>its, their</b>. Nouns: <b>book, page</b>.'),
    P('Which two words make it?', S('they\'re'), ['they are', 'they were', 'their'], 0, '<b>They\'re</b> is they are.'),
    T('Their desks are big. They\'re happy.', ['They\'re'], TC, 'They are: <b>They\'re</b>. Their desks: whose desks.'),
    P('Which two words make it?', S('you\'re'), ['you were', 'you are', 'your'], 1, '<b>You\'re</b> is you are.'),
    T('Its cover is red. It\'s new.', ['It\'s'], TC, 'It is: <b>It\'s</b>. Its cover: whose cover.')
  ],
  L2: [
    P(WW, S('Look, ___ raining!'), ['its', 'your', 'it\'s'], 2, 'It is raining: <b>it\'s</b>.'),
    P(WW, S('Eli and Dov sharpened ___ pencils.'), ['they\'re', 'their', 'you\'re'], 1, 'Whose pencils: <b>their</b>.'),
    P(WW, S('Shmuli, ___ story is funny!'), ['you\'re', 'they\'re', 'your'], 2, 'Whose story: <b>your</b>.'),
    W(RT, S('The boys are done. ___ reading now.'), ['Avrumi', 'They\'re. They are reading.'], ['Chaim', 'Their. It is the boys.'], 0, 'They are reading: <b>They\'re</b>.', { c: ['Binyamin', 'They. It is short.'], pay: 'Avrumi got it!' }),
    P(WW, S('The bus in the picture lost ___ wheel.'), ['you\'re', 'its', 'it\'s'], 1, 'Whose wheel: <b>its</b>.'),
    P(WW, S('Shaul, ___ a great artist!'), ['you\'re', 'your', 'its'], 0, 'You are an artist: <b>you\'re</b>.')
  ],
  L3: [
    B('It\'s a funny story.', FB, 'It is: <b>It\'s a funny story.</b>', ['its'], { show: fixit('Its a funny story.') }),
    B('The hawk spread its wings.', FB, 'Whose wings: <b>The hawk spread its wings.</b>', ['it\'s'], { show: fixit('The hawk spread it\'s wings.') }),
    B('Their pictures are bright.', FB, 'Whose pictures: <b>Their pictures are bright.</b>', ['they\'re'], { show: fixit('They\'re pictures are bright.') }),
    B('You\'re a good friend.', FB, 'You are: <b>You\'re a good friend.</b>', ['your'], { show: fixit('Your a good friend.') }),
    B('They\'re in the class.', FB, 'They are: <b>They\'re in the class.</b>', ['their'], { show: fixit('Their in the class.') }),
    B('Is this your pencil?', FB, 'Whose pencil: <b>Is this your pencil?</b>', ['you\'re'], { show: fixit('Is this you\'re pencil?') })
  ],
  big: { label: 'The book note', pic: '/pics/g2-story-c3p2.webp', alt: 'Rabbi Gold holds up Shmuli\'s finished book while Shmuli, Abba, Zeidy and the boys clap and laugh',
    lines: ['<b>Shmuli wrote a note about his book.</b>', 'Five words are wrong. Fix them.'],
    steps: [
      B('It\'s my first book.', 'Fix the first sentence.', 'It is: <b>It\'s my first book.</b>', ['its'], { from: 'Its my first book.', to: 'It\'s my first book.' }),
      B('A hawk is on its cover.', 'Fix the next one.', 'Whose cover: <b>A hawk is on its cover.</b>', ['it\'s'], { from: 'A hawk is on it\'s cover.', to: 'A hawk is on its cover.' }),
      B('Rabbi Gold says you\'re a good writer.', 'Fix the next one.', 'You are: <b>Rabbi Gold says you\'re a good writer.</b>', ['your'], { from: 'Rabbi Gold says your a good writer.', to: 'Rabbi Gold says you\'re a good writer.' }),
      B('They\'re happy.', 'Fix the next one.', 'They are: <b>They\'re happy.</b>', ['their'], { from: 'Eli and Dov read it. Their happy.', to: 'They\'re happy.' }),
      B('Their faces are smiling.', 'Fix the last one.', 'Whose faces: <b>Their faces are smiling.</b>', ['they\'re'], { from: 'They\'re faces are smiling.', to: 'Their faces are smiling.' })
    ] },
  oops: { who: 'Dovid', say: 'Dovid wrote about the book. What went wrong?', wrote: 'The book lost <b>it\'s</b> cover.',
    opts: ['Its tells whose: no apostrophe.', 'Book needs a capital.', 'Lost needs an s.'], right: 0,
    why: 'It is cover makes no sense: <b>The book lost its cover.</b>', pay: 'Its!',
    fix: B('The book lost its cover.', FB, 'Whose cover: <b>The book lost its cover.</b>', ['it\'s'], { show: fixit('The book lost it\'s cover.') }) },
  mixed: [
    P('Which word fits?', S('Shmuli drew the picture ___. (No one helped.)'), ['himself', 'hisself', 'his'], 0, 'Shmuli is the doer: <b>himself</b>.'),
    P('Which contraction fits?', S('___ write a new one. (I will)'), ['I\'m', 'I\'ll', 'I\'ve'], 1, 'I will: <b>I\'ll</b>.'),
    P('Which pronoun fits?', S('Rabbi Gold read ___ the book. (Shmuli and Eli)'), ['they', 'their', 'them'], 2, 'After read: <b>them</b>.'),
    P('Which word fits?', S('Shmuli says: The book is ___.'), ['mine', 'my', 'myself'], 0, 'No noun after it: <b>mine</b>.')
  ],
  check: [
    T('It\'s late. Its light is on.', ['It\'s'], TC, 'It is: <b>It\'s</b>. Its light: whose light.'),
    P(WW, S('The boys say ___ writing a play.'), ['their', 'they\'re', 'its'], 1, 'They are writing: <b>they\'re</b>.'),
    B('Your book is done.', FB, 'Whose book: <b>Your book is done.</b>', ['you\'re'], { show: fixit('You\'re book is done.') }),
    P(WW, S('The robot lost ___ arm.'), ['it\'s', 'they\'re', 'its'], 2, 'Whose arm: <b>its</b>.'),
    W(RT, S('Shaul, ___ picture is great!'), ['Yehuda', 'Your. Whose picture? Shaul\'s.'], ['Naftali', 'You\'re. It is about Shaul.'], 0, 'Whose picture: <b>your</b>.', { c: ['Avi', 'You. It is short.'] }),
    So('Sort the words.', BINS, [['they\'re', 0], ['it\'s', 0], ['your', 1], ['its', 1], ['pencil', 2], ['desk', 2]], 'Two words joined: <b>they\'re, it\'s</b>. Tells whose: <b>your, its</b>. Nouns: <b>pencil, desk</b>.'),
    P(WW, S('___ cover has a hawk on it.'), ['It\'s', 'Its', 'They\'re'], 1, 'Whose cover: <b>Its</b>.'),
    B('They\'re at the table.', FB, 'They are: <b>They\'re at the table.</b>', ['their'], { show: fixit('Their at the table.') }),
    P(WW, S('Dov, ___ next!'), ['your', 'you\'re', 'their'], 1, 'You are next: <b>you\'re</b>.'),
    T('Your desk is clean. You\'re ready.', ['You\'re'], TC, 'You are: <b>You\'re</b>. Your desk: whose desk.'),
    P(WW, S('The boys put away ___ crayons.'), ['it\'s', 'their', 'they\'re'], 1, 'Whose crayons: <b>their</b>.'),
    B('The bunny wiggled its ears.', FB, 'Whose ears: <b>The bunny wiggled its ears.</b>', ['it\'s'], { show: fixit('The bunny wiggled it\'s ears.') })
  ],
  done: { say: 'I can pick it\'s or its!', pic: '/pics/g2-story-c3p3.webp', alt: 'Rabbi Gold sits close to Shmuli with a hand on his shoulder while Shmuli beams with his fists up',
    made: 'The book note', home: 'Write one sentence with it\'s and one with its.' }
});
