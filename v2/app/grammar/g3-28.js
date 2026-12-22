/* v2/app/grammar/g3-28.js: Grammar Level 3, Lesson 28: Apostrophes in possessive nouns.
   SOURCE: skill and order from her Grade 3 grammar book (lessons 33-34, Apostrophes in possessive nouns; the second, a review, goes to the game).
   Our own sentences. The rule taught: first ask "does it own something?" If not, no apostrophe (two books). One owner: 's (Shmuli's page).
   Many owners that end in s: the apostrophe after the s (the boys' pictures). Many owners with no s (men, children): 's. A plain plural never
   gets an apostrophe (two apple's is wrong).
   Break-tested: owners that end in s when there is one (class, bus, glass) are left out ("class" appears only as a plain word in a tap line);
   its / it's never shown; "Gold" (Rabbi Gold) is a name, never a first build word, so the maker never lowers it.
   Two-right test: "The dogs bark." and "The dog's bark." both make sense, so every card or phrase names the owned thing after the owner,
   or says it owns nothing ("three cats in the yard"); boy's / boys' are pinned with "(one boy)" / "(two boys)" or a show line; sort cards
   are meanings ("the hats of two boys"), so the apostrophe is never on the card (he decides it: MISTAKES 7c).
   Builds on: Level 3, Lesson 27 (more than one owner). Engine: gr-unit.js. Story: Shmuli's book (g2-story pages). Seat 3L2. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who;
var sh = function (s) { return '<p class="spsent"><b>' + s + '</b></p>'; }, fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var BINS = ['No apostrophe', 'Add \'s', 'Add only \''], HOW = 'How do you write it?';
var NM = 'Tap every word that needs an apostrophe.', NW = 'Which word needs an apostrophe?', WH = 'Where does the apostrophe go?';
GRU({
  id: 'gr-g3-28', shufPicks: true, code: 'MECH.L03.07', game: { game: 'case', skill: 'MECH.L03.07' },
  alt: {},
  skill: 'I can place the apostrophe in owner words.',
  builds: 'Level 3, Lesson 27: more than one owner',
  photos: [['/pics/g2-story-c1p2.webp', 'Four boys write on lined paper at their desks with pencils'], ['/pics/g2-story-c3p1.webp', 'Shmuli and Shaul draw together at a desk, coloring a sunny picture of a bus, trees and a house'], ['/pics/g2-story-c3p2.webp', 'Rabbi Gold holds up Shmuli\'s finished book while the family and friends clap and laugh']],
  hook: { label: 'Shmuli\'s book', title: 'Apostrophe or no apostrophe?',
    pic: '/pics/g2-story-cover.webp', alt: 'Shmuli colors a big sheet of paper covered with little pictures of his year',
    pair: [{ text: 'Two <b>books</b> are on the desk.' }, { text: 'The <b>boys\'</b> books are on the desk.' }], point: 'Books owns nothing, so it gets no apostrophe. The boys own the books: boys\'.',
    lines: ['<b>Two books are on the desk.</b>', 'Whose books are they?', 'Today: put the apostrophe only on owners.'] },
  hookb: P(NW, sh('The boys books are on the desk.'), ['boys', 'books', 'desk'], 0, 'The boys own the books: <b>boys\'</b>. Books owns nothing: no apostrophe.', { pay: 'Boys\'!' }),
  warm: [
    P('Many men have coats. Which is right?', '', ['the mens coats', 'the men\'s coats', 'the mens\' coats'], 1, 'Men has no s at the end: <b>the men\'s coats</b>.'),
    P('How many owners are there?', sh('The boys\' desks were neat.'), ['just one', 'more than one', 'no owner'], 1, 'The apostrophe is after the s: <b>more than one boy</b>.')
  ],
  teach: [
    { label: 'owns nothing', title: 'Owns nothing? <em>No apostrophe.</em>', text: 'Rabbi Gold held up two books.',
      steps: [['Two books: more than one book.', [4, 5], 'hA'], ['Books owns nothing here. No apostrophe.', []]],
      end: 'A plain plural owns nothing. It gets no apostrophe.' },
    { label: 'where it goes', title: 'Where does the <em>apostrophe</em> go?', text: 'Shmuli\'s page has the boys\' pictures.',
      steps: [['One owner, Shmuli: \'s.', [0], 'hA'], ['Many boys: the apostrophe goes after the s.', [4], 'hB']],
      end: 'One owner: \'s. Many owners that end in s: only the apostrophe.' },
    { label: 'ask first', title: 'Ask: does it <em>own</em>?', text: 'Rabbi Gold\'s desk held two pens.',
      steps: [['Does Rabbi Gold own something? Yes, the desk.', [1], 'hA'], ['Do the pens own something? No. No apostrophe.', [5], 'hD']],
      end: 'First ask: does it own something? If not, no apostrophe.' }
  ],
  we: [
    So(HOW, BINS, [['the pencil of one boy', 1], ['the pencils of two boys', 2], ['two pencils on a desk', 0], ['the hats of many men', 1], ['the books of three boys', 2], ['three books on a shelf', 0]], 'No owner: pencils, books. One boy or many men: boy\'s, men\'s. Many boys: boys\'.', { hint: 'Does it own something? How many? Does it end in s?' }),
    W('Which word is right? Who\'s right?', sh('The ___ pages were full. (many boys)'), ['Avi', 'Boys. The s shows there are many.'], ['Dovid', 'Boy\'s. An owner gets \'s.'], 2, 'Many boys own the pages: <b>boys\'</b>. Avi left out the apostrophe. Dovid wrote one boy.', { c: ['Naftali', 'Boys\'. Many owners: the apostrophe after the s.'], hint: 'How many boys? Do they own the pages?', pay: 'Naftali is right!' }),
    T('The boys pencils sat by Shmulis two books.', ['boys', 'Shmulis'], NM, 'The boys own the pencils. Shmuli owns the books: <b>boys\'</b>, <b>Shmuli\'s</b>. Pencils and books own nothing.', { hint: 'Find the owners. Skip the plain plurals.' }),
    B('Rabbi Gold\'s book was big.', 'Build it. Rabbi Gold owns the book.', 'One owner: <b>Rabbi Gold\'s book</b>.', ['Golds\'', 'Golds'], { show: sh('Rabbi Gold had a book. It was big.'), hint: 'One owner gets \'s.' })
  ],
  levels: ['Level 1: apostrophe or no apostrophe', 'Level 2: where it goes', 'Level 3: fix it'],
  L1: [
    P(NW, sh('Two pages fell off Elis desk.'), ['pages', 'Elis', 'desk'], 1, 'Eli owns the desk: <b>Eli\'s</b>. Pages owns nothing.'),
    P(NW, sh('The mens coats hung on hooks.'), ['mens', 'coats', 'hooks'], 0, 'The men own the coats: <b>men\'s</b>. Coats and hooks own nothing.'),
    P('Which one is right?', '', ['Two book\'s fell.', 'Two books fell.', 'Two books\' fell.'], 1, 'Books owns nothing: <b>Two books fell.</b>'),
    P(NW, sh('The pens are in the boys bags.'), ['pens', 'boys', 'bags'], 1, 'The boys own the bags: <b>boys\'</b>. Pens and bags own nothing.'),
    P('Which one is right?', '', ['We sold plum\'s.', 'We sold plums.', 'We sold plums\'.'], 1, 'Plums owns nothing: <b>We sold plums.</b>'),
    P(NW, sh('Hops ears stood up.'), ['Hops', 'ears', 'up'], 0, 'Hop owns the ears: <b>Hop\'s</b>.'),
    T('Two pages fell off Elis desk onto Zeidys rug.', ['Elis', 'Zeidys'], NM, 'Eli owns the desk and Zeidy owns the rug: <b>Eli\'s</b>, <b>Zeidy\'s</b>. Pages owns nothing.', { hint: 'Find each owner. Does the word after it belong to him?' }),
    T('Hops ears stood up when the mens hats fell.', ['Hops', 'mens'], NM, 'Hop owns the ears and the men own the hats: <b>Hop\'s</b>, <b>men\'s</b>. Ears and hats own nothing.', { hint: 'Find each owner. Does the word after it belong to him?' }),
    T('Six plums sat in Avis basket by Dovids cups.', ['Avis', 'Dovids'], NM, 'Avi owns the basket and Dovid owns the cups: <b>Avi\'s</b>, <b>Dovid\'s</b>. Plums and cups own nothing.', { hint: 'Plums and cups just name more than one. Who owns something?' })
  ],
  L2: [
    P('Which word fits? (one boy)', 'the ___ pencil', ['boy\'s', 'boys\'', 'boys'], 0, 'One boy owns it: <b>the boy\'s pencil</b>.', { hint: 'One owner: add \'s.' }),
    P('Which word fits? (two boys)', 'the ___ pencils', ['boy\'s', 'boys\'', 'boys'], 1, 'Two boys own them, and boys ends in s: <b>the boys\' pencils</b>.', { hint: 'Many owners that end in s: the apostrophe goes after the s.' }),
    So(HOW, BINS, [['the bag of one boy', 1], ['the bags of two boys', 2], ['three bags on a hook', 0], ['the toys of many children', 1], ['the caps of four boys', 2], ['four caps on a peg', 0]], 'No owner: bags, caps. One boy or many children: boy\'s, children\'s. Many boys: boys\'.'),
    W('How do you fix it? Who\'s right?', sh('Shmuli wrote: Two apple\'s fell.'), ['Eli', 'Apple\'s is right. It ends in s.'], ['Naftali', 'Apples. The apples own nothing.'], 1, 'The apples own nothing: <b>Two apples fell.</b> No apostrophe.', { c: ['Avi', 'Apples\'. Two of them, so the apostrophe goes last.'] }),
    P(WH + ' (many men)', sh('the mens shoes'), ['mens\'', 'men\'s', 'no apostrophe'], 1, 'Men has no s at the end: <b>men\'s</b>.'),
    P(WH, sh('three cats in the yard'), ['cat\'s', 'cats\'', 'no apostrophe'], 2, 'The cats own nothing: <b>no apostrophe</b>.')
  ],
  L3: [
    B('The boys sang two songs.', 'Fix it. Nobody owns anything.', 'No owners: <b>The boys sang two songs.</b>', ['boy\'s', 'song\'s'], { show: fixit('The boy\'s sang two song\'s.') }),
    B('Eli\'s pencil broke.', 'Fix it. Eli owns the pencil.', 'One owner: <b>Eli\'s pencil</b>.', ['Elis', 'Elis\''], { show: fixit('Elis pencil broke.') }),
    B('The two boys\' desks were neat.', 'Fix it. Two boys own the desks.', 'Two boys: <b>boys\'</b>. Desks owns nothing.', ['boy\'s', 'desk\'s'], { show: fixit('The two boy\'s desk\'s were neat.') }),
    B('The men\'s hats were wet.', 'Fix it. Men has no s at the end.', 'Men: <b>men\'s</b>. Hats owns nothing.', ['mens\'', 'hat\'s'], { show: fixit('The mens\' hat\'s were wet.') }),
    P('How many words need an apostrophe?', sh('Elis book, two pens, three cups'), ['1 word', '2 words', '3 words'], 0, 'Only Eli is an owner: <b>Eli\'s</b>. Pens and cups own nothing.'),
    T('Rabbi Golds class read Shmulis book about Hop.', ['Golds', 'Shmulis'], NM, 'Rabbi Gold has the class. Shmuli owns the book: <b>Gold\'s</b>, <b>Shmuli\'s</b>. Class owns nothing.')
  ],
  big: { label: 'Shmuli\'s book page', pic: '/pics/g2-story-c3p2.webp', alt: 'Rabbi Gold holds up Shmuli\'s finished book while the family and friends clap and laugh',
    lines: ['<b>Shmuli wrote the last page of his book.</b>', 'Some apostrophes are wrong or missing. Fix them.'],
    steps: [
      T('Shmulis book has ten page\'s. The boys pictures are in it. Rabbi Golds smile was big. The mens hands clapped.', ['Shmulis', 'page\'s', 'boys', 'Golds', 'mens'], 'Tap the 5 words with apostrophe mistakes.', '<b>Shmuli\'s, pages, boys\', Gold\'s, men\'s</b>. Pages owns nothing.', { pay: 'All five!' }),
      B('Shmuli\'s book has ten pages.', 'Fix it. One owner, and ten pages.', 'One owner: <b>Shmuli\'s</b>. Pages owns nothing.', ['Shmulis', 'page\'s'], { from: 'Shmulis book has ten page\'s.', to: 'Shmuli\'s book has ten pages.' }),
      B('The boys\' pictures are in it.', 'Fix it. Many boys drew them.', 'Many boys: <b>boys\'</b>.', ['boy\'s', 'picture\'s'], { from: 'The boys pictures are in it.', to: 'The boys\' pictures are in it.' }),
      B('Rabbi Gold\'s smile was big.', 'Fix it. One owner, Rabbi Gold.', 'One owner: <b>Gold\'s</b>.', ['Golds\''], { from: 'Rabbi Golds smile was big.', to: 'Rabbi Gold\'s smile was big.' }),
      B('The men\'s hands clapped.', 'Fix it. Men has no s at the end.', 'Men: <b>men\'s</b>.', ['mens\''], { from: 'The mens hands clapped.', to: 'The men\'s hands clapped.' })
    ] },
  oops: { who: 'Dovid', say: 'Dovid wrote about lunch. What went wrong?', wrote: 'We ate the <b>apple\'s</b>.',
    opts: ['Apples owns nothing. No apostrophe.', 'It needs the apostrophe last: apples\'.', 'Ate needs an apostrophe: ate\'s.'], right: 0,
    why: 'The apples own nothing, so there is no apostrophe: <b>We ate the apples.</b>', pay: 'No apostrophe!',
    fix: B('We ate the apples.', 'Fix it. Build it.', 'No owner: <b>apples</b>.', ['apple\'s'], { show: fixit('We ate the apple\'s.') }) },
  mixed: [
    P('Which is the plural of leaf?', '', ['leafs', 'leaves', 'leafes'], 1, 'Leaf ends in f. F turns to v: <b>leaves</b>.'),
    P('Which noun is abstract?', sh('Shmuli felt pride in his book.'), ['pride', 'book', 'Shmuli'], 0, 'You cannot touch <b>pride</b>. It is a feeling.'),
    P('Where does the comma go?', sh('Dear Rabbi Gold'), ['After Dear.', 'After Gold.', 'After Rabbi.'], 1, 'After the whole greeting: <b>Dear Rabbi Gold,</b>')
  ],
  check: [
    P(NW, sh('Three cups sat on Avis tray.'), ['cups', 'Avis', 'tray'], 1, 'Avi owns the tray: <b>Avi\'s</b>. Cups owns nothing.'),
    P(WH + ' (two boys)', sh('the boys bikes'), ['boy\'s', 'boys\'', 'no apostrophe'], 1, 'Two boys: <b>boys\'</b>.'),
    So(HOW, BINS, [['the hat of one boy', 1], ['the hats of two boys', 2], ['two hats on a hook', 0], ['the shoes of many men', 1]], 'No owner: hats. One boy or many men: boy\'s, men\'s. Two boys: boys\'.'),
    B('Two dogs ran home.', 'Fix it. Nobody owns anything.', 'No owner: <b>Two dogs ran home.</b>', ['dog\'s'], { show: fixit('Two dog\'s ran home.') }),
    W('How do you fix it? Who\'s right?', sh('Eli wrote: the childrens\' toys'), ['Dovid', 'Children\'s. Children has no s at the end.'], ['Shmuli', 'Childrens\'. The apostrophe goes last.'], 0, 'Children has no s at the end: <b>the children\'s toys</b>.', { c: ['Avi', 'Childrens. No apostrophe at all.'] }),
    P('Which one is right?', '', ['Three pen\'s broke.', 'Three pens broke.', 'Three pens\' broke.'], 1, 'Pens owns nothing: <b>Three pens broke.</b>'),
    P(WH, sh('four birds in a tree'), ['bird\'s', 'birds\'', 'no apostrophe'], 2, 'The birds own nothing: <b>no apostrophe</b>.'),
    B('Naftali\'s cap is red.', 'Fix it. Naftali owns the cap.', 'One owner: <b>Naftali\'s cap</b>.', ['Naftalis', 'Naftalis\''], { show: fixit('Naftalis cap is red.') }),
    P(WH + ' (many men)', sh('the mens car'), ['men\'s', 'mens\'', 'no apostrophe'], 0, 'Men has no s at the end: <b>men\'s</b>.'),
    T('The boys bikes sat by Elis shed.', ['boys', 'Elis'], NM, 'The boys own the bikes. Eli owns the shed: <b>boys\'</b>, <b>Eli\'s</b>. Bikes owns nothing.'),
    P('How many words need an apostrophe?', sh('Hops ears, two cups, Zeidys hat, Avis pen'), ['1 word', '2 words', '3 words'], 2, 'Hop, Zeidy and Avi are owners: <b>Hop\'s</b>, <b>Zeidy\'s</b>, <b>Avi\'s</b>. Cups owns nothing.'),
    P(WH + ' (one boy)', sh('the boys coat'), ['boys\'', 'boy\'s', 'no apostrophe'], 1, 'One boy: <b>boy\'s</b>.')
  ],
  done: { say: 'I can place the apostrophe!', pic: '/pics/g2-story-c3p3.webp', alt: 'Rabbi Gold sits close to Shmuli with a hand on his shoulder while Shmuli beams with his fists up',
    made: 'Shmuli\'s book page', home: 'Write two things at home that someone owns. Put in the apostrophe.' }
});
