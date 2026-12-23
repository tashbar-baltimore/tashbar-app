/* v2/app/grammar/g2-33.js: Grammar Level 2, Lesson 33: Titles of books (MECH.L02.03). The last lesson of Level 2.
   SOURCE: skill and order from her grammar books (Grade 2 map row MECH 3). Our own titles (her rule).
   The rule taught: a book title starts with a capital, and every word gets a capital except the small words in the middle:
   a, an, the, and, but, or, of, in, on, at, to, for. The list is on the screen; we never say "short words".
   Checked against breaking words: is, it, are, be are short but are not on the list, so they get a capital (The Ship Is Fast);
   with, from, over, into, up, off, as, so are left out (books do them both ways); no title ends in a small word (the last-word
   rule is not taught at Level 2, and no title here needs it); a name (Hop, Eli) gets a capital anyway, so a name is never the only
   word that decides an item. No underline or slant at Level 2.
   Two-right test: each title has one right way by the list on screen; every wrong choice breaks it (a small word with a capital,
   an important word left small, a small first word left small). No word-tile builds: tiles show their capitals and would give
   the answer. Level 3 is fixing titles.
   Builds on: Lesson 9, proper nouns with a capital. Engine: gr-unit.js. Story: the little red ship (g1-ship). Eli writes the covers. */
var T = GR.tap, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find;
var S = function (t) { return '<p class="spsent">' + t + '</p>'; };
var SM = S('Small words: a, an, the, and, but, or, of, in, on, at, to, for');
var WT = 'Which book title is right?';
var CAP = 'Tap every word that needs a capital.';
var FX = 'Fix the title. Which one is right?';
var MID = ['gets a capital', 'stays small'];
GRU({
  id: 'gr-g2-33', code: 'MECH.L02.03',
  skill: 'I can write the title of a book.',
  builds: 'Lesson 9: names get a capital',
  alt: {},
  photos: [['/pics/g1-ship-p2.webp', 'Shmuli holds up a little red toy ship'], ['/pics/g1-ship-p5.webp', 'Shmuli and Eli put a toy fish and a yellow duck on the little red ship'], ['/pics/g1-ship-p7.webp', 'A giant splash from the tub soaks Shmuli, Eli and Hop']],
  hook: { label: 'The little red ship', title: 'A book needs a <em>title</em>.',
    pic: '/pics/g1-ship-p2.webp', alt: 'Shmuli proudly holds up a little red toy sailboat while Hop peeks out from a bush',
    pair: [{ text: 'the little red ship' }, { text: '<b>The Little Red Ship</b>' }], point: 'A book title gets capitals.',
    lines: ['the little red ship', '<b>The Little Red Ship</b>', 'Today: capitals in a book title.'] },
  hookb: P(WT, '', ['The little red ship', 'The Little Red Ship', 'the Little Red Ship'], 1, 'Each word gets a capital: <b>The Little Red Ship</b>.', { pay: 'A real title!' }),
  warm: [
    T('eli and shmuli live in baltimore.', ['eli', 'shmuli', 'baltimore'], CAP, 'Names of people and places get capitals: <b>Eli, Shmuli, Baltimore</b>.'),
    P('Which one is right?', '', ['Hop sat by eli.', 'Hop sat by Eli.', 'hop sat by Eli.'], 1, 'Both names get a capital: <b>Hop sat by Eli.</b>')
  ],
  teach: [
    { label: 'a title', title: 'A book\'s name is its <em>title</em>.', text: 'The Little Red Ship',
      steps: [['This is the name of Shmuli\'s book: its title.', [0, 1, 2, 3], 'hB'], ['Each word starts with a capital.', [0, 1, 2, 3], 'hA']],
      end: '<b>The Little Red Ship</b>' },
    { label: 'small words', title: '<em>Small words</em> stay small.', text: 'A Ship for the Duck',
      steps: [['<b>for</b> and <b>the</b> are small words.', [2, 3], 'hB'], ['In the middle, they stay small: no capital.', []]],
      end: 'Small words: a, an, the, and, but, or, of, in, on, at, to, for.' },
    { label: 'first word', title: 'The <em>first</em> word gets a capital.', text: 'The Day of the Big Splash',
      steps: [['<b>The</b> is first. It gets a capital.', [0], 'hA'], ['This <b>the</b> is in the middle. It stays small.', [3], 'hB']],
      end: 'The first word always gets a capital.' },
    { label: 'is, it', title: '<em>Is</em> gets a capital too.', text: 'The Ship Is Fast',
      steps: [['The small-word list has no <b>is</b>.', [2], 'hA'], ['So it gets a capital.', [2], 'hA']],
      end: 'Only the words on the list stay small.' }
  ],
  we: [
    T('a ship for the duck', ['a', 'ship', 'duck'], CAP, 'First word, and the big words: <b>A Ship for the Duck</b>.', { show: SM, hint: 'The words for and the are on the list.' }),
    P(WT, SM, ['A Ship For The Duck', 'A Ship for the Duck', 'a Ship for the Duck'], 1, 'Small words stay small: <b>A Ship for the Duck</b>.', { hint: 'Find the small words.' }),
    So('Sort the middle words of a title.', MID, [['ship', 0], ['the', 1], ['is', 0], ['for', 1]], 'Ship and is get capitals. The and for stay small.', { show: SM, hint: 'Look at the list. Is it there?' }),
    W('Who\'s right?', WT, ['Naftali', 'The Ship is Fast. Small words stay small.'], ['Chaim', 'The Ship Is Fast. The list has no is.'], 1, 'The list has no <b>is</b>: <b>The Ship Is Fast</b>.', { c: ['Avi', 'The ship is fast. Only the first word.'], hint: 'Read the list of small words.', pay: 'Chaim got it!' })
  ],
  levels: ['Level 1: find the capitals', 'Level 2: pick the right title', 'Level 3: fix the title'],
  L1: [
    T('hop and the big splash', ['hop', 'big', 'splash'], CAP, 'First word, and the big words: <b>Hop and the Big Splash</b>.', { show: SM }),
    P(WT, SM, ['Hop in the Tub', 'Hop In The Tub', 'hop in the tub'], 0, 'In and the stay small: <b>Hop in the Tub</b>.'),
    F('Tap each word that stays small.', ['the', 'ship', 'and', 'for', 'tub', 'duck'], ['the', 'and', 'for'], 'Small words: <b>the, and, for</b>.', { show: SM }),
    P(WT, SM, ['The wet bunny', 'The Wet Bunny', 'The Wet bunny'], 1, 'Every big word gets a capital: <b>The Wet Bunny</b>.'),
    T('a duck on the ship', ['a', 'duck', 'ship'], CAP, 'First word, and the big words: <b>A Duck on the Ship</b>.', { show: SM }),
    P('Which word stays small?', S('the day of the big splash') + SM, ['day', 'of', 'splash'], 1, '<b>Of</b> is on the list: <b>The Day of the Big Splash</b>.')
  ],
  L2: [
    P(WT, SM, ['A hot day for Hop', 'A Hot Day For Hop', 'A Hot Day for Hop'], 2, '<b>For</b> stays small: <b>A Hot Day for Hop</b>.'),
    W('Who\'s right?', WT, ['Dovid', 'Eli and the Red Ship. The words and, the stay small.'], ['Avi', 'Eli And The Red Ship. Every word.'], 0, '<b>and</b>, <b>the</b> are on the list: <b>Eli and the Red Ship</b>.', { c: ['Naftali', 'Eli and the red ship. Only the name.'] }),
    So('Sort the middle words of a title.', MID, [['it', 0], ['of', 1], ['are', 0], ['an', 1], ['wet', 0], ['at', 1]], 'It, are, wet get capitals. Of, an, at stay small.', { show: SM }),
    P(WT, SM, ['The Ship is in the Tub', 'The Ship Is in the Tub', 'The Ship Is In The Tub'], 1, 'Is gets a capital. In and the stay small: <b>The Ship Is in the Tub</b>.'),
    T('hop is in a tub', ['hop', 'is', 'tub'], CAP, 'The list has no is: <b>Hop Is in a Tub</b>.', { show: SM }),
    P('Which word needs a capital?', S('a day at the tub') + SM, ['at', 'day', 'the'], 1, '<b>Day</b> is a big word: <b>A Day at the Tub</b>.')
  ],
  L3: [
    GR.build('The Little Red Ship', 'Build the title. Pick the right tiles.', 'Every big word gets a capital: <b>The Little Red Ship</b>.', ['the', 'little', 'red'], { low: false, show: S('the little red ship') + SM }),
    GR.build('Hop and the Duck', 'Build the title. Pick the right tiles.', '<b>and</b>, <b>the</b> stay small: <b>Hop and the Duck</b>.', ['And', 'The', 'duck'], { low: false, show: S('hop and the duck') + SM }),
    P(FX, S('the Big Splash') + SM, ['the Big splash', 'The Big Splash', 'The big splash'], 1, 'The first word gets a capital: <b>The Big Splash</b>.'),
    GR.build('A Ship for the Duck', 'Build the title. Pick the right tiles.', 'For and the stay small: <b>A Ship for the Duck</b>.', ['a', 'For', 'duck'], { low: false, show: S('a ship for the duck') + SM }),
    P(FX, S('The Ship is Red') + SM, ['The Ship Is Red', 'The ship is red', 'The Ship is red'], 0, 'The list has no is: <b>The Ship Is Red</b>.'),
    GR.build('Shmuli at the Tub', 'Build the title. Pick the right tiles.', 'At and the stay small: <b>Shmuli at the Tub</b>.', ['At', 'The', 'tub'], { low: false, show: S('shmuli at the tub') + SM })
  ],
  big: { label: 'Fix the book covers', pic: '/pics/g1-ship-p5.webp', alt: 'Shmuli puts a toy fish and Eli puts a yellow duck on a little red ship in the tub while Hop watches',
    lines: ['<b>Shmuli made three little books. Eli wrote the covers:</b>', 'the little red ship', 'Hop In The Tub', 'a duck for hop'],
    steps: [
      T('the little red ship', ['the', 'little', 'red', 'ship'], CAP, 'Every word: <b>The Little Red Ship</b>.', { show: SM, pay: 'All four!', from: 'the little red ship', to: 'The Little Red Ship' }),
      P(FX, S('Hop In The Tub') + SM, ['Hop in the Tub', 'Hop In the Tub', 'Hop in The Tub'], 0, 'In and the stay small: <b>Hop in the Tub</b>.', { from: 'Hop In The Tub', to: 'Hop in the Tub' }),
      P(FX, S('a duck for hop') + SM, ['A Duck For Hop', 'a Duck for Hop', 'A Duck for Hop'], 2, 'First word, and Duck and Hop: <b>A Duck for Hop</b>.', { from: 'a duck for hop', to: 'A Duck for Hop' }),
      P('Shmuli made one more book. Which title is right?', SM, ['Hop and the big splash', 'Hop and the Big Splash', 'Hop And The Big Splash'], 1, '<b>Hop and the Big Splash</b>.', { to: 'Hop and the Big Splash' }),
      P('Eli made a book too. Which title is right?', SM, ['A Nap On The Towel', 'a nap on the towel', 'A Nap on the Towel'], 2, 'On and the stay small: <b>A Nap on the Towel</b>.', { to: 'A Nap on the Towel' })
    ] },
  oops: { who: 'Avi', say: 'Avi wrote this title. What went wrong?', wrote: 'Avi wrote: <b>The Ship is in the Tub</b>',
    opts: ['In needs a capital too.', 'Tub should stay small.', 'The list has no is. So Is gets a capital.'], right: 2,
    why: '<b>Is</b> gets a capital: The Ship Is in the Tub.', pay: 'Is gets a capital!',
    fix: P(FX, '', ['The Ship Is in the Tub', 'The Ship is in the tub', 'The ship is in the tub'], 0, '<b>The Ship Is in the Tub</b>') },
  mixed: [
    P('Which one is right?', '', ['Eli said, “The ship is fast!”', 'Eli said, “the ship is fast!”', 'Eli said, “The ship is fast”!'], 0, 'A capital, and the ! inside: <b>Eli said, “The ship is fast!”</b>'),
    P('Which ending fits?', S('The ship was fast, but ___'), ['it tipped over.', 'it was fast.', 'it was fast too.'], 0, 'Something different: <b>it tipped over.</b>'),
    P(WT, SM, ['The Fish and the Duck', 'The Fish And The Duck', 'The fish and the duck'], 0, '<b>and</b>, <b>the</b> stay small: <b>The Fish and the Duck</b>.'),
    P('Which word fits?', S('Hop jumped ___ the ship. (Hop was on top of it.)'), ['under', 'on', 'behind'], 1, 'On top: <b>on</b>.'),
    P('Which word fits?', S('The ship is ___ than the duck.'), ['big', 'bigger', 'biggest'], 1, 'Than: two. <b>Bigger</b>.')
  ],
  check: [
    T('the ship and a fish', ['the', 'ship', 'fish'], CAP, 'First word, and the big words: <b>The Ship and a Fish</b>.', { show: SM }),
    P(WT, SM, ['A Day in the Sun', 'A Day In The Sun', 'a day in the sun'], 0, 'In and the stay small: <b>A Day in the Sun</b>.'),
    So('Sort the middle words of a title.', MID, [['is', 0], ['to', 1], ['duck', 0], ['or', 1]], 'Is and duck get capitals. To and or stay small.', { show: SM }),
    P(FX, S('the Red Ship') + SM, ['The Red Ship', 'the red ship', 'The red Ship'], 0, 'The first word gets a capital: <b>The Red Ship</b>.'),
    P('Which word stays small?', S('a nap in the sun') + SM, ['nap', 'sun', 'in'], 2, '<b>In</b> is on the list: <b>A Nap in the Sun</b>.'),
    W('Who\'s right?', WT, ['Avi', 'It Is a Wet Day. It and is get capitals.'], ['Dovid', 'It is a Wet Day. The word is stays small.'], 0, 'It and is are not on the list: <b>It Is a Wet Day</b>.', { c: ['Chaim', 'It Is A Wet Day. Every word.'] }),
    GR.build('Eli and the Fish', 'Build the title. Pick the right tiles.', '<b>and</b>, <b>the</b> stay small: <b>Eli and the Fish</b>.', ['And', 'The', 'fish'], { low: false, show: S('eli and the fish') + SM }),
    T('a towel for hop', ['a', 'towel', 'hop'], CAP, 'First word, and the big words: <b>A Towel for Hop</b>.', { show: SM }),
    P(WT, SM, ['The Boat Is Red', 'The Boat is Red', 'The boat is red'], 0, 'The list has no is: <b>The Boat Is Red</b>.'),
    F('Tap each word that stays small.', ['of', 'ship', 'at', 'is', 'an', 'tub'], ['of', 'at', 'an'], 'Small words: <b>of, at, an</b>. Is gets a capital.', { show: SM }),
    P(FX, S('A splash at the Tub') + SM, ['A Splash At The Tub', 'A Splash at the Tub', 'a splash at the tub'], 1, 'Splash gets a capital: <b>A Splash at the Tub</b>.'),
    P('Which word stays small?', S('a ship for the bunny') + SM, ['ship', 'for', 'bunny'], 1, '<b>For</b> is on the list: <b>A Ship for the Bunny</b>.')
  ],
  done: { say: 'I can write the title of a book!', pic: '/pics/g1-ship-p8.webp', alt: 'Hop sleeps curled up on a striped towel in the sun while Shmuli and Eli tiptoe away with the ship',
    made: 'Shmuli\'s three book covers, fixed', home: 'Find a book at home. Read its title. Which small words stay small?' }
});
