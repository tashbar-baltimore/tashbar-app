/* v2/app/grammar/g3-38.js: Grammar Level 3, Lesson 38: Book titles (MECH.L03.10).
   SOURCE: skill and order from her Grade 3 grammar book (lesson 45). Our own titles.
   The rules taught (one point a screen), growing Level 2, Lesson 33: (1) a title gets a capital on the first word and on every important
   word; (2) the small words in the middle stay small (the list is on screen: a, an, the, and, but, or, of, in, on, at, to, for);
   (3) new at Level 3: the last word always gets a capital, even a small word (The Hat Hop Hid In); (4) new: a title inside a sentence
   keeps its capitals (Eli read The Little Red Ship.).
   Break-tested: with, from, over, into, up, off, as, so are done both ways in books: never in a title; is, it, are, was, that are
   short but not on the list, so they get a capital (A Turtle Is Slow); a name gets a capital anyway, so a name is never the only word
   that decides an item; no underline or slant (no tiles: tiles would show the capitals and give the answer); a title never starts a
   sentence here, so a sentence capital never decides an item.
   Two-right test: each title has one right way by the list on screen; every wrong choice breaks one rule (a small middle word with a
   capital, an important word left small, a small last word left small); no tap text has its target word twice.
   Who's right?: Avi (we), Naftali (L2), Dovid (check).
   Builds on: Level 2, Lesson 33 (titles of books). Engine: gr-unit.js. Story: Our Class Book (g2-story pages). Seat 3L2. */
var T = GR.tap, So = GR.sort, P = GR.pick, W = GR.who;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; }, fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var SM = S('Small words: a, an, the, and, but, or, of, in, on, at, to, for');
var WR = 'Which title is written right?', TC = 'Tap the words that need a capital.', TT = 'Tap the title words that need a capital.', TS = function (t) { return { show: S('The title: <b>' + t + '</b>') }; }, FX = 'Fix it. Which one is right?';
var BINS = ['Capital', 'Small in the middle'];
GRU({
  id: 'gr-g3-38', shufPicks: true, code: 'MECH.L03.10', game: { game: 'case', skill: 'MECH.L03.10' },
  alt: {},
  skill: 'I can write book titles with capitals.',
  builds: 'Level 2, Lesson 33: titles of books',
  photos: [['/pics/g2-story-c1p2.webp', 'Four boys write on lined paper at their desks with pencils, with Hop peeking from a bookshelf'], ['/pics/g2-story-c1p3.webp', 'Shmuli rests his chin on his hand and looks up, thinking, in front of an empty page'], ['/pics/g2-story-c2p3.webp', 'Shmuli dreams in a big thought bubble of a toy bunny robot, lemonade, a sailboat with a crab, a tent, a turtle and Eli with a frog on his head']],
  hook: { label: 'Our class book', title: 'Capitals in a <em>title</em>.',
    pic: '/pics/g2-story-c1p1.webp', alt: 'Rabbi Gold, smiling, holds up a big blank book to his class of boys, with Hop on a shelf behind him',
    pair: [{ text: 'the hat hop hid in' }, { text: '<b>The Hat Hop Hid In</b>' }], point: 'A title gets capitals: the first word, the last word and the important words.',
    lines: ['<b>Our class is making a book!</b>', 'Every story needs a title.', 'Today: capitals in titles.'] },
  hookb: P(WR, '', ['The Little Red Ship', 'The little red ship', 'The Little Red ship'], 0, 'Every important word: <b>The Little Red Ship</b>.', { pay: 'A title!' }),
  warm: [
    P('Which verb fits?', S('<b>Tomorrow Shmuli ___ a story.</b>'), ['will print', 'will prints', 'will printed'], 0, 'After will, the plain verb: <b>will print</b>.'),
    P('Which one needs capitals?', '', ['rabbi gold', 'a big book', 'the class'], 0, 'A name: <b>Rabbi Gold</b>.')
  ],
  teach: [
    { label: 'important words', title: 'Capitals for <em>important</em> words.', text: 'The Little Red Ship',
      steps: [['The first word: The.', [0], 'hA'], ['Important words: Little, Red, Ship.', [1, 2, 3], 'hB']],
      end: 'The first word and every important word get a capital.' },
    { label: 'small words', title: 'Small words <em>stay small</em>.', vs: 'Small words: a, an, the, and, but, or, of, in, on, at, to, for', text: 'The Hat on the Bed',
      steps: [['In the middle: on, the.', [2, 3], 'hA'], ['They are on the list. They stay small.', [2, 3], 'hB']],
      end: 'A small word from the list stays small in the middle.' },
    { label: 'the last word', title: 'The last word gets a <em>capital</em>.', text: 'The Hat Hop Hid In',
      steps: [['In is a small word.', [4], 'hA'], ['But it is last. So: In.', [4], 'hD']],
      end: 'The last word always gets a capital, even a small word.' },
    { label: 'in a sentence', title: 'In a sentence, it <em>keeps</em> its capitals.', text: 'Eli read The Bell Mystery.',
      steps: [['The title is in the sentence.', [2, 3, 4], 'hA'], ['It keeps its capitals: The Bell Mystery.', [2, 3, 4], 'hB']],
      end: 'A title in a sentence keeps every capital.' }
  ],
  we: [
    P(WR, SM, ['A Hawk in the Sky', 'A Hawk In The Sky', 'a hawk in the sky'], 0, 'In and the stay small: <b>A Hawk in the Sky</b>.', { hint: 'Find the small words.' }),
    W('How is it written? Who\'s right?', S('the boy and the frog'), ['Dovid', 'The Boy And The Frog. Every word.'], ['Avi', 'The Boy and the Frog. And, the stay small.'], 1, 'Small words in the middle stay small: <b>The Boy and the Frog</b>.', { c: ['Chaim', 'The boy and the frog. Just the first.'], hint: 'Which words are on the list?', pay: 'Avi is right!' }),
    T('a tent for the night', ['a', 'tent', 'night'], TC, '<b>A Tent for the Night</b>: for and the stay small.', { hint: 'The first word, the last word, the important words.' }),
    So('Capital, or small in the middle?', BINS, [['is', 0], ['Hop', 0], ['ship', 0], ['and', 1], ['of', 1], ['the', 1]], 'Capital: is, Hop, ship. Small: and, of, the. Is is short, but it is not on the list.', { hint: 'Is it on the list?' })
  ],
  levels: ['Level 1: find the capitals', 'Level 2: pick the title', 'Level 3: titles in sentences'],
  L1: [
    T('a turtle on the rock', ['a', 'turtle', 'rock'], TC, '<b>A Turtle on the Rock</b>: on and the stay small.'),
    So('Capital, or small in the middle?', BINS, [['it', 0], ['are', 0], ['robot', 0], ['in', 1], ['to', 1], ['for', 1]], 'Capital: it, are, robot. Small: in, to, for.'),
    T('lemonade for a hot day', ['lemonade', 'hot', 'day'], TC, '<b>Lemonade for a Hot Day</b>: for and a stay small.'),
    P(WR, '', ['Eli and the Frog', 'Eli And The Frog', 'Eli and the frog'], 0, 'And, the stay small: <b>Eli and the Frog</b>.'),
    T('a rock to sit on', ['a', 'rock', 'sit', 'on'], TC, '<b>A Rock to Sit On</b>: on is last, so it gets a capital.'),
    P(WR, '', ['What the Bell Is For', 'What the Bell Is for', 'What The Bell Is For'], 0, 'For is last: <b>What the Bell Is For</b>.')
  ],
  L2: [
    P(WR, SM, ['The Crab on the Boat', 'The Crab On The Boat', 'The crab on the boat'], 0, 'On and the stay small: <b>The Crab on the Boat</b>.'),
    P('Which word stays small?', S('a gift for zeidy'), ['for', 'a', 'gift'], 0, '<b>For</b> is on the list, in the middle. A is first: A Gift for Zeidy.'),
    W('How is it written? Who\'s right?', S('a cup of lemonade'), ['Naftali', 'A Cup of Lemonade. Of stays small.'], ['Shmuli', 'A Cup Of Lemonade. Every word.'], 0, 'Of is on the list: <b>A Cup of Lemonade</b>.', { c: ['Avi', 'a Cup of Lemonade. A is small.'], pay: 'Naftali is right!' }),
    P(WR, '', ['A Place to Hide In', 'A Place to Hide in', 'A Place To Hide In'], 0, 'To stays small. In is last: <b>A Place to Hide In</b>.'),
    P('Which short word gets a capital?', S('a robot is in the box'), ['is', 'in', 'the'], 0, 'Is is not on the list: <b>A Robot Is in the Box</b>.'),
    P(WR, '', ['Shmuli Reads to Hop', 'Shmuli Reads To Hop', 'Shmuli reads to Hop'], 0, 'To stays small: <b>Shmuli Reads to Hop</b>.'),
    T('a gift for zeidy', ['a', 'gift', 'zeidy'], TC, '<b>A Gift for Zeidy</b>: for stays small.', { hint: 'The first word, the last word, the important words.' }),
    T('a robot is in the box', ['a', 'robot', 'is', 'box'], TC, '<b>A Robot Is in the Box</b>: is is not on the list. In and the stay small.', { hint: 'Is it on the list of small words?' }),
    So('Capital, or small in the middle?', BINS, [['was', 0], ['cup', 0], ['that', 0], ['at', 1], ['or', 1], ['an', 1]], 'Capital: was, cup, that. Small: at, or, an. Was and that are short, but they are not on the list.', { hint: 'Is it on the list?' })
  ],
  L3: [
    P(FX, fixit('Eli read the little red ship.'), ['Eli read The Little Red Ship.', 'Eli read the Little Red Ship.', 'Eli Read The Little Red Ship.'], 0, 'The title keeps its capitals: <b>Eli read The Little Red Ship.</b>'),
    P(FX, fixit('We like a hawk in the sky.'), ['We like A Hawk in the Sky.', 'We like a Hawk in the Sky.', 'We like A Hawk In The Sky.'], 0, 'The title: <b>A Hawk in the Sky</b>.'),
    T('Dov wrote a tent in the yard.', ['a', 'tent', 'yard'], TT, 'The title: <b>A Tent in the Yard</b>.', TS('a tent in the yard')),
    P(FX, fixit('Shaul made the boy and the frog.'), ['Shaul made The Boy and the Frog.', 'Shaul made The Boy And The Frog.', 'Shaul made the Boy and the Frog.'], 0, 'The title: <b>The Boy and the Frog</b>.'),
    P('Which one is written right?', '', ['Rabbi Gold read Lemonade for All.', 'Rabbi Gold read lemonade for all.', 'Rabbi Gold read Lemonade For All.'], 0, 'The title: <b>Lemonade for All</b>.'),
    T('Eli likes the hat hop hid in.', ['the', 'hat', 'hop', 'hid', 'in'], TT, 'The title: <b>The Hat Hop Hid In</b>. In is last.', TS('the hat hop hid in')),
    T('Avi read lemonade on a hot day.', ['lemonade', 'hot', 'day'], TT, 'The title: <b>Lemonade on a Hot Day</b>. On and a stay small.', TS('lemonade on a hot day'))
  ],
  big: { label: 'Fix the class book', pic: '/pics/g2-story-c2p3.webp', alt: 'Shmuli dreams in a big thought bubble of a toy bunny robot, lemonade, a sailboat with a crab, a tent, a turtle and Eli with a frog on his head',
    lines: ['<b>Rabbi Gold\'s class made a book.</b>', 'Fix the titles on the first page.'],
    steps: [
      P('Story 1. Which title is right?', '', ['The Bunny Robot', 'The bunny robot', 'the Bunny Robot'], 0, 'First and important words: <b>The Bunny Robot</b>.', { to: '1. The Bunny Robot' }),
      P('Story 2. Which title is right?', SM, ['A Sailboat and a Crab', 'A Sailboat And A Crab', 'A sailboat and a crab'], 0, 'And, a stay small: <b>A Sailboat and a Crab</b>.', { to: '2. A Sailboat and a Crab' }),
      P('Story 3. Which title is right?', '', ['The Tent We Slept In', 'The Tent We Slept in', 'The Tent we Slept In'], 0, 'In is last: <b>The Tent We Slept In</b>.', { to: '3. The Tent We Slept In' }),
      P('Story 4. Which title is right?', '', ['A Turtle Is Slow', 'A Turtle is Slow', 'A turtle is slow'], 0, 'Is is not on the list: <b>A Turtle Is Slow</b>.', { to: '4. A Turtle Is Slow' }),
      T('Shmuli wrote eli and the frog.', ['eli', 'frog'], TT, 'The title: <b>Eli and the Frog</b>.', TS('eli and the frog'))
    ] },
  oops: { who: 'Chaim', say: 'Chaim wrote this title. What went wrong?', wrote: 'Shmuli wrote <b>A Bed to Sleep in</b>.',
    opts: ['The last word always gets a capital: In.', 'In is a small word, so it is right.', 'Bed should be small.'], right: 0,
    why: 'In is last: <b>A Bed to Sleep In</b>.', pay: 'In!',
    fix: P(FX, fixit('A Bed to Sleep in'), ['A Bed to Sleep In', 'A Bed to Sleep in', 'A Bed To Sleep In'], 0, 'The last word gets a capital: <b>In</b>.') },
  mixed: [
    P('Which verb fits?', S('<b>Soon the class ___ the book.</b>'), ['will print', 'will printing', 'printed'], 0, 'Soon is later: <b>will print</b>.'),
    P('Which one is written right?', '', ['Rabbi Gold met Dr. Fine.', 'Rabbi Gold met Dr Fine.', 'Rabbi Gold met dr. Fine.'], 0, 'A capital and a period: <b>Dr.</b>'),
    P('Which past verb is spelled right?', S('<b>Yesterday Shmuli ___ his page. (erase)</b>'), ['erased', 'eraseed', 'erasd'], 0, 'Erase ends in e: add only -d. <b>erased</b>.'),
    P('Which one is written right?', '', ['Dov said, “I like it!”', 'Dov said “I like it!”', 'Dov said, “i like it!”'], 0, 'A comma, the marks, a capital: <b>Dov said, “I like it!”</b>')
  ],
  check: [
    P(WR, '', ['A Frog on My Head', 'A Frog On My Head', 'A frog on my head'], 0, 'On stays small: <b>A Frog on My Head</b>.'),
    T('the crab in my boat', ['the', 'crab', 'my', 'boat'], TC, '<b>The Crab in My Boat</b>: in stays small.'),
    So('Capital, or small in the middle?', BINS, [['was', 0], ['bunny', 0], ['at', 1]], 'Capital: was, bunny. Small: at.'),
    P('Which word stays small?', S('hop and the hawk'), ['the', 'hop', 'hawk'], 0, '<b>The</b> is on the list, in the middle: Hop and the Hawk.'),
    W('How is it written? Who\'s right?', S('a hill to sit on'), ['Dovid', 'A Hill to Sit On. The last word gets one.'], ['Chaim', 'A Hill to Sit on. On is small.'], 0, 'On is last: <b>A Hill to Sit On</b>.', { c: ['Avi', 'A Hill To Sit On. Every word.'] }),
    P(FX, fixit('Eli read the bell mystery.'), ['Eli read The Bell Mystery.', 'Eli read the Bell Mystery.', 'Eli read The bell mystery.'], 0, 'The title keeps its capitals: <b>The Bell Mystery</b>.'),
    P(WR, '', ['What the Box Is For', 'What The Box Is For', 'What the Box is For'], 0, 'The stays small, is gets one: <b>What the Box Is For</b>.'),
    P('Which short word gets a capital?', S('a bunny that sat on the rug'), ['that', 'on', 'the'], 0, 'That is not on the list: <b>A Bunny That Sat on the Rug</b>.'),
    T('Dov wrote a gift for abba.', ['a', 'gift', 'abba'], TT, 'The title: <b>A Gift for Abba</b>.', TS('a gift for abba')),
    P(WR, '', ['Pita and the Fig Tree', 'Pita And The Fig Tree', 'Pita and the fig tree'], 0, 'And, the stay small: <b>Pita and the Fig Tree</b>.'),
    P(FX, fixit('We read a rock to sit on.'), ['We read A Rock to Sit On.', 'We read A Rock To Sit On.', 'We read a Rock to Sit On.'], 0, 'The title: <b>A Rock to Sit On</b>.'),
    P(WR, '', ['The Hawk Flew to Us', 'The Hawk Flew To Us', 'The Hawk flew to Us'], 0, 'To stays small: <b>The Hawk Flew to Us</b>.'),
    T('a hat for hop', ['a', 'hat', 'hop'], TC, '<b>A Hat for Hop</b>: for stays small. Hop is last, and a name.')
  ],
  done: { say: 'I can write book titles!', pic: '/pics/g2-story-c1p1.webp', alt: 'Rabbi Gold, smiling, holds up a big blank book to his class of boys, with Hop on a shelf behind him',
    made: 'The class book page', home: 'Write the title of a book you like.' }
});
