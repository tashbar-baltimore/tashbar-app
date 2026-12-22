/* v2/app/reading/t0002.js: Reading Grade 1, Review Room T-0002 "Add the E" (READ.LV.L02.04) on the shared stage. Seat RD1-FIX
   (session_01BjE2DazPzcNBJ2wW6WWjL6, 2026-12-22). MADE BY HAND on rd-unit.js: rr2stage.js has no "sound-it-out" kind, so do not
   regenerate this page from review-room/lessons/T-0002.json; change it here.
   SOURCE: review-room/lessons/T-0002.json (version 1): the quiet e (cap, cape; man, mane; kit, kite; cub, cube; plan, plane), the
   trap "not every word gets a quiet e" (hop, hope), and the library book The Cake Mistake (art g1-cake-cover, g1-cake-p1..p8; the
   Review Room read only its first 3 pages: here he reads the whole book, our own words for each picture).
   SKILL: read words with a quiet e in a story, and know them from the short word without it (no e: the vowel is short).
   SHAPE (TEACH-PRACTICE-DEEPEN 1b, a game follows: Snowline, Level 1 Unit 9, a with a quiet e: the book's words are mostly a_e): Today, 2 warm-ups, Watch me then Together
   for each of 3 teach cards, a Try of 6 done on the story, the check of 6 (a second set on a fail), Done.
   Rule 11 (Level 1): every word on screen is taught by the end of Word Study Level 1 (node docs/v2-all/program/rd-read.js reading/t0002).
   RD-READ-OK: zeidy, quiet, mistake
   ('quiet' is the lesson's own word, said and shown with cap and cape in Watch me)
   Break-tested: each "Which word fits?" has one word that makes sense in its line (Yum! rules out pin and kit); each "add a quiet e"
   has one real word that is the short word + e; each "tap the words with a quiet e" counts only words that end in a quiet e
   (has, is, the, he end in no quiet e; "Hop" and "hops" have none: the trap).
   Who's right?: Avi (we), Moshe (L3), Shimon (check). Builds on: Word Study Level 1, Units 9-11 (a_e, i_e, o_e, u_e). */
var T = GR.tap, P = GR.pick, W = GR.who;
var RT = 'Who\'s right?', FIT = 'Which word fits?', TAP1 = 'Tap the word with a quiet e.', TAP2 = 'Tap the 2 words with a quiet e.';
/* Together: cap + e (card 1), Who's right? (card 2), then a fill-in and a tap (card 3). Fresh review 2 (rd1-fix-fresh2.json):
   the taps count only words that end in a quiet e (no dives, smiles, rides), Hop's check names the cake. */
var bl = function (s) { return '<b>' + s + '</b>'; };
var plus = function (w) { return '<b>' + w + '</b> + e = ?'; };
/* The Cake Mistake: one page per library picture, 3 short sentences each (6 words or fewer) */
var BOOK = [
  ['Shmuli and Abba bake a cake. They mix in six eggs. Hop sits in a sack.', 'g1-cake-p1', 'Shmuli and Abba pour eggs into a big mixing bowl, with Hop the bunny in a sack'],
  ['Shmuli can mix. Abba can bake. Hop can sniff!', 'g1-cake-p2', 'Shmuli stirs the batter while Abba slides a cake pan into the oven and Hop sniffs'],
  ['It is a big cake. It is a fine cake! Zeidy will like it.', 'g1-cake-p3', 'Shmuli looks at a tall cake and thinks of Zeidy smiling'],
  ['Then Hop jumps up. He dives at the cake! No, Hop, no!', 'g1-cake-p4', 'Hop leaps at the cake as Shmuli and Abba look on'],
  ['The cake is flat. The stand tips. What a mess!', 'g1-cake-p5', 'Shmuli and Hop stare at the flat cake, the stand tipped over'],
  ['Shmuli is sad. But Abba smiles. It is just a cake!', 'g1-cake-p6', 'Shmuli throws up his arms at the flat cake while Abba laughs'],
  ['Zeidy is at the shop. He has a wide smile. He sees the flat cake.', 'g1-cake-p7', 'Zeidy comes into the bakery with a big smile and sees the flat cake'],
  ['Zeidy takes a bite. Yum! It is a fine cake. A flat cake is fun!', 'g1-cake-p8', 'Zeidy holds a piece of the flat cake while everyone laughs']
];
var PG = BOOK.map(function (b) { return b[0]; });
RDU({
  story: BOOK.map(function (b) { return { text: b[0], pic: '/pics/' + b[1] + '.webp', alt: b[2] }; }),
  id: 'rd-t0002', code: 'RDG.RR0002.L01', game: { game: 'snowline', skill: 'WS.G1.U09' }, shufPicks: true,
  grower: { label: 'Cake book', slots: 40 },
  skill: 'I can read words with a quiet e in a story.',
  builds: 'Word Study Level 1, Units 9 to 11: words with a quiet e',
  photos: [['/pics/g1-cake-cover.webp', 'Shmuli holds up a cake with Abba, and Hop peeks up']],
  hook: { label: 'The Cake Mistake', title: 'Read a book: The Cake Mistake.',
    pic: '/pics/g1-cake-cover.webp', alt: 'Shmuli holds up a cake with Abba, and Hop peeks up',
    lines: ['<b>Shmuli and Abba bake a cake.</b>', 'Then Hop jumps up!', 'Read the words with a quiet e.'] },
  hookb: P('What do Shmuli and Abba bake?', PG[0], ['a cake', 'a bun', 'a hat'], 0, 'It says: they bake <b>a cake</b>.', { pay: 'You got it!' }),
  warm: [
    P('Which word has a long a?', '', ['cake', 'cat', 'clap'], 0, 'c, a, k, e: <b>cake</b>. The e is quiet. The a says its name.'),
    P('Which word has a long i?', '', ['kite', 'kit', 'spit'], 0, 'k, i, t, e: <b>kite</b>. The e is quiet. The i says its name.')
  ],
  teach: [
    { label: 'cap, cape', title: 'The quiet e', text: 'A cap. Add an e. A cape.',
      steps: [['<b>cap</b>: the a is short.', [1], 'hA'], ['Add an e at the end. The e is quiet.', [5], 'hB'], ['<b>cape</b>: now the a says its name!', [8], 'hD']],
      end: 'A quiet e at the end makes the a, i, o or u say its name.' },
    { label: 'e or no e', title: 'e or no e?', text: 'Shmuli can mix. Zeidy has a wide smile.',
      steps: [['<b>mix</b>: no e at the end. The i is short.', [2], 'hA'], ['<b>wide</b>: a quiet e. The i says its name.', [7], 'hB'], ['<b>smile</b>: a quiet e too.', [8], 'hD']],
      end: 'No e at the end: short. A quiet e: it says its name.' },
    { label: 'read it', title: 'Read it. Does it fit?', text: 'Zeidy takes a bite. It is a fine cake.',
      steps: [['<b>bite</b>, not bit. Zeidy takes a bite.', [3], 'hA'], ['<b>fine</b>, not fin. A fine cake.', [8], 'hB'], ['Read the whole line. Does it fit? Yes!', [5, 6, 7, 8, 9], 'hD']],
      end: 'Read the e word. Then read the whole line.' }
  ],
  we: [
    P('Add a quiet e to cap. What is the new word?', plus('cap'), ['cape', 'cap', 'cups'], 0, 'cap + e = <b>cape</b>. The a says its name.', { hint: 'The a says its name now.' }),
    W(RT, 'Which word has a quiet e?', ['Avi', 'wide'], ['Moshe', 'mix'], 0, '<b>wide</b> ends in a quiet e. Mix has no e.', { c: ['Dovid', 'his'], hint: 'Look at the end of each word.', pay: 'Avi got it!' }),
    P(FIT, bl('Hop takes a ___. Yum!'), ['bite', 'pins', 'kits'], 0, 'Hop takes a <b>bite</b>. Yum!', { hint: 'Put each word in. Read the line.' }),
    T('Abba can bake. Hop can sniff!', ['bake'], TAP1, 'b, a, k, e: <b>bake</b>. The e is quiet.', { hint: 'Find the word that ends in e.' })
  ],
  levels: ['Try it'],
  /* find the quiet e words: lines like the book's (Hop ate the cake is a new line) */
  L1: [
    T('Shmuli and Abba bake a cake.', ['bake', 'cake'], TAP2, 'The quiet e: <b>bake</b>, <b>cake</b>.'),
    T('Hop ate the cake!', ['ate', 'cake'], TAP2, 'The quiet e: <b>ate</b>, <b>cake</b>.'),
    T('Abba has a smile.', ['smile'], TAP1, 'The quiet e: <b>smile</b>.'),
    T('He has a wide smile.', ['wide', 'smile'], TAP2, 'The quiet e: <b>wide</b>, <b>smile</b>.'),
    T('It is a fine cake!', ['fine', 'cake'], TAP2, 'The quiet e: <b>fine</b>, <b>cake</b>.'),
    T('Zeidy will like it.', ['like'], TAP1, 'The quiet e: <b>like</b>.')
  ],
  /* read the book: the answer is a quiet e word in it */
  L2: [
    P('What can Abba do?', PG[1], ['bake', 'mix', 'sniff'], 0, 'It says: Abba can <b>bake</b>.', { proof: false }),
    P('What does Hop dive at?', PG[3], ['the cake', 'the sack', 'Abba'], 0, 'It says: he dives at <b>the cake</b>.'),
    P('What does Abba do?', PG[5], ['He smiles.', 'He is sad.', 'He dives.'], 0, 'It says: <b>Abba smiles.</b>'),
    P('What does Zeidy have?', PG[6], ['a wide smile', 'a big red cap', 'a kite'], 0, 'It says: he has <b>a wide smile</b>.'),
    P('What does Zeidy take?', PG[7], ['a bite', 'a nap', 'a kite'], 0, 'It says: Zeidy takes <b>a bite</b>.'),
    P('Will Zeidy like the cake?', PG[2], ['Yes, he will like it.', 'No, he will not like it.', 'He will not see it.'], 0, 'It says: <b>Zeidy will like it.</b>')
  ],
  /* make the word: add the quiet e, and know when there is none */
  L3: [
    P('Add a quiet e to kit. What is the new word?', plus('kit'), ['kite', 'kit', 'kits'], 0, 'kit + e = <b>kite</b>. The i says its name.'),
    P('Add a quiet e to cub. What is the new word?', plus('cub'), ['cube', 'cub', 'cubs'], 0, 'cub + e = <b>cube</b>. The u says its name.'),
    P('Add a quiet e to plan. What is the new word?', plus('plan'), ['plane', 'plan', 'plans'], 0, 'plan + e = <b>plane</b>. The a says its name.'),
    P(FIT, bl('Hop can ___ up.'), ['hop', 'hope', 'hip'], 0, 'Hop can <b>hop</b> up. No quiet e: the o is short.'),
    P(FIT, bl('Abba can ___ a cake.'), ['bake', 'back', 'bags'], 0, 'Abba can <b>bake</b> a cake.'),
    W(RT, 'Which word has a long o?', ['Moshe', 'hope'], ['Yehuda', 'hop'], 0, '<b>hope</b>: a quiet e, so the o says its name. Hop has no e.', { c: ['Naftali', 'hot'], pay: 'Moshe got it!' })
  ],
  /* the check: new words and new lines he has not met, and the book */
  check: [
    T('Dov rode his bike home.', ['rode', 'bike', 'home'], 'Tap the 3 words with a quiet e.', 'The quiet e: <b>rode</b>, <b>bike</b>, <b>home</b>.'),
    T('Eli has a cute cat.', ['cute'], TAP1, 'The quiet e: <b>cute</b>.'),
    P('Add a quiet e to pin. What is the new word?', plus('pin'), ['pine', 'pin', 'pins'], 0, 'pin + e = <b>pine</b>. The i says its name.'),
    P('Add a quiet e to hop. What is the new word?', plus('hop'), ['hope', 'hop', 'hops'], 0, 'hop + e = <b>hope</b>. The o says its name.'),
    P(FIT, bl('Dov can ___ a kite.'), ['make', 'mix', 'mops'], 0, 'Dov can <b>make</b> a kite.'),
    P(FIT, bl('Eli rode on a ___ in the sky.'), ['plane', 'plan', 'plans'], 0, 'A <b>plane</b> is in the sky.'),
    P('What is flat?', PG[4], ['the cake', 'the sack', 'Hop'], 0, 'It says: <b>the cake is flat</b>.'),
    P('What does Hop do to the cake?', PG[3], ['He dives at the cake.', 'He bakes a big cake.', 'He takes a big bite.'], 0, 'It says: <b>he dives at the cake!</b>'),
    W(RT, 'Which word has a quiet e?', ['Shimon', 'rope'], ['Naftali', 'rip'], 0, '<b>rope</b> ends in a quiet e. Rip has none.', { c: ['Yehuda', 'rot'] })
  ],
  done: { say: 'I can read words with a quiet e!', pic: '/pics/g1-cake-p8.webp', alt: 'Zeidy holds a piece of the flat cake while everyone laughs',
    made: 'The Cake Mistake', home: 'Read The Cake Mistake at home. Find the words with a quiet e.' }
});
