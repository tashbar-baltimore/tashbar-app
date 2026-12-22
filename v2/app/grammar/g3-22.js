/* v2/app/grammar/g3-22.js: Grammar Level 3, Lesson 22: Spelling plural nouns.
   SOURCE: skill and order from her Grade 3 grammar book (lesson 27, Spelling plural nouns). Our own sentences.
   The rules taught: look at the end of the word, then pick the way. Most words just add s (cups). Words that end in s, x, ch or sh add es
   (foxes, benches, dishes: Lesson 18). A consonant before y: change y to i, add es (cherries: Lesson 19). New today: many words that end in
   f or fe change to ves (leaf, leaves; shelf, shelves; knife, knives; loaf, loaves; half, halves). "Many", not all: chef and roof just add s.
   Break-tested (two-right test): hoof, scarf and dwarf (hooves and hoofs are both said), roof (rooves is in some dictionaries), bus (buses and
   busses), and every o word (zeros, zeroes) are left out of every item. Chef is named in teach 2 as the exception and never asked.
   "Leafs", "knifes" and "loafs" are offered only as plural nouns, where they are wrong (they are verbs: he loafs).
   Builds on: Level 3, Lesson 19 (plurals with y to ies) and Lesson 18 (s and es). Engine: gr-unit.js. Story: the snack stand (g1-snack pages). Seat 3L2. */
var T = GR.tap, B = GR.build, So = GR.sort, P = GR.pick, W = GR.who, F = GR.find, Sp = GR.spell;
var sh = function (s) { return '<p class="spsent"><b>' + s + '</b></p>'; }, fixit = function (s) { return '<p class="spsent">Fix it: <b>' + s + '</b></p>'; };
var PL = function (w) { return 'Which is the plural of ' + w + '?'; }, DO = function (w) { return 'How do you make ' + w + ' plural?'; };
var S1 = 'Just add s', ES = 'Add es', IES = 'Change y to i, add es', VES = 'Change f or fe to ves';
var BP = 'Build it. Use the plural.', SPL = 'Spell the word for more than one.';
GRU({
  id: 'gr-g3-22', code: 'GRAM.L03.17', game: { game: 'switch-yard', skill: 'GRAM.L03.17' },
  alt: {},
  skill: 'I can spell plurals by looking at the end of the word.',
  builds: 'Level 3, Lesson 19: plurals with y to ies',
  photos: [['/pics/g1-snack-p2.webp', 'One boy holds up a big plum and the other holds a warm bun at their snack stand'], ['/pics/g1-snack-p5.webp', 'Three boys look up at the snack stand where Abba and Zeidy smile over baskets of plums and challah'], ['/pics/g1-snack-p8.webp', 'A crowd of happy boys eat plums and buns at the snack stand']],
  hook: { label: 'The snack stand', title: 'One loaf, two <em>loaves</em>.',
    pic: '/pics/g1-snack-cover.webp', alt: 'Two smiling boys stand behind a striped snack stand with a bowl of plums and a basket of challah rolls',
    pair: [{ text: 'One <b>loaf</b> of challah.' }, { text: 'Two <b>loaves</b> of challah.' }], point: 'Loaf ends in f. The f turns to v, then add es: loaves.',
    lines: ['<b>One loaf. Two loaves.</b>', 'Where did the f go?', 'Today: look at the end of the word, then spell the plural.'] },
  hookb: P(PL('loaf'), '', ['loafs', 'loaves', 'loafes'], 1, 'Loaf ends in f. Change f to v, add es: <b>loaves</b>.', { pay: 'Loaves!' }),
  warm: [
    P(PL('cherry'), '', ['cherrys', 'cherries', 'cherryes'], 1, 'R before y: change y to i, add es. <b>Cherries</b>.'),
    P(PL('bench'), '', ['benches', 'benchs', 'benchies'], 0, 'Bench ends in ch. Add es: <b>benches</b>.')
  ],
  teach: [
    { label: 'f to v', title: 'F turns to <em>v</em>.', text: 'The leaves fell on the shelves.',
      steps: [['Leaf ends in f. Change f to v, add es: leaves.', [1], 'hA'], ['Shelf ends in f. Shelves.', [5], 'hB']],
      end: 'Leaf, leaves. Shelf, shelves. Half, halves.' },
    { label: 'fe to ves', title: 'Fe turns to <em>ves</em> too.', text: 'Abba put two knives on the stand.',
      steps: [['Knife ends in fe. Change fe to ves: knives.', [3], 'hA'], ['Many f and fe words do this. Not all: chef, chefs.', []]],
      end: 'Many f and fe words change to ves.' },
    { label: 'look at the end', title: 'Look at the <em>end</em> first.', text: 'Two foxes ate four loaves.',
      steps: [['Fox ends in x. Add es: foxes.', [1], 'hA'], ['Loaf ends in f. Loaves.', [4], 'hB'], ['The end of the word tells you the way.', []]],
      end: 'S, x, ch, sh: es. Y after a consonant: ies. F or fe: often ves. Most others: s.' }
  ],
  we: [
    P(PL('shelf'), '', ['shelfs', 'shelfes', 'shelves'], 2, 'Shelf ends in f. <b>Shelves</b>.', { hint: 'Look at the last letter.' }),
    W('How do you make knife plural? Who\'s right?', sh('Abba needs two ___.'), ['Avi', 'Knifes. Just add s.'], ['Dovid', 'Knives. Fe turns to ves.'], 1, 'Knife ends in fe: <b>knives</b>.', { c: ['Chaim', 'Knifies. Change e to i.'], hint: 'What are the last two letters?', pay: 'Dovid is right!' }),
    So('How do you make it plural?', [VES, ES, S1], [['leaf', 0], ['dish', 1], ['plum', 2], ['half', 0], ['fox', 1], ['bun', 2]], 'F: leaves, halves. Sh and x: dishes, foxes. The rest just add s: plums, buns.', { hint: 'Look at the end of each word.' }),
    Sp('halves', SPL, 'Eli cut the plums into ___.', 'Half ends in f: <b>halves</b>.', { hint: 'half, f turns to v, then es.' })
  ],
  levels: ['Level 1: which way?', 'Level 2: pick the plural', 'Level 3: spell it'],
  L1: [   /* GR-FIX 2026-12-22 (S1): he sorts the words by how they make the plural, or spells the plural, instead of picking a rule */
    So('How does it make the plural? Sort the words.', [ES, VES, S1], [['box', 0], ['wolf', 1], ['bun', 2]], 'Box ends in x: <b>boxes</b>. Wolf ends in f: <b>wolves</b>. Bun: just add s, <b>buns</b>.'),
    So('How does it make the plural? Sort the words.', [IES, ES, VES], [['puppy', 0], ['lunch', 1], ['knife', 2]], 'P before y: <b>puppies</b>. Lunch ends in ch: <b>lunches</b>. Knife ends in fe: <b>knives</b>.'),
    So('How does it make the plural? Sort the words.', [S1, IES, VES], [['day', 0], ['berry', 1], ['leaf', 2]], 'A before y: just add s, <b>days</b>. R before y: <b>berries</b>. Leaf ends in f: <b>leaves</b>.'),
    So('How does it make the plural? Sort the words.', [ES, S1, IES], [['dish', 0], ['plum', 1], ['baby', 2]], 'Dish ends in sh: <b>dishes</b>. Plum: just add s, <b>plums</b>. B before y: <b>babies</b>.'),
    Sp('boxes', SPL, 'We packed the plums in ___.', 'Box ends in x: add es, <b>boxes</b>.'),
    Sp('knives', SPL, 'Abba washed the ___.', 'Knife ends in fe: change it to ves, <b>knives</b>.')
  ],
  L2: [
    P(PL('half'), 'Cut the plum into two ___.', ['halfs', 'halves', 'halfes'], 1, 'Half ends in f: <b>halves</b>.'),
    P(PL('dish'), 'Abba washed the ___ after lunch.', ['dishes', 'dishs', 'dishies'], 0, 'Dish ends in sh: <b>dishes</b>.'),
    P(PL('life'), '', ['lifes', 'lifs', 'lives'], 2, 'Life ends in fe: <b>lives</b>.'),
    F('Tap every word that changes to ves.', ['leaf', 'plum', 'shelf', 'cup', 'calf', 'stand'], ['leaf', 'shelf', 'calf'], 'Leaf, shelf and calf end in f: <b>leaves, shelves, calves</b>.'),
    P(PL('family'), 'Three ___ came to the snack stand.', ['familys', 'families', 'familyes'], 1, 'L before y: <b>families</b>.'),
    W('How do you make leaf plural? Who\'s right?', sh('The ___ turned red.'), ['Naftali', 'Leaves. F turns to v.'], ['Chaim', 'Leafs. Just add s.'], 0, 'Leaf ends in f: <b>leaves</b>.', { c: ['Avi', 'Leafies. Add ies.'] })
  ],
  L3: [
    Sp('loaves', SPL, 'We sold six ___ of challah.', 'Loaf ends in f: <b>loaves</b>.'),
    B('Abba put the knives away.', BP, 'Knife ends in fe: <b>knives</b>.', ['knifes', 'knife'], { show: sh('Abba put the ___ away. (knife)') }),
    Sp('boxes', SPL, 'Eli carried two ___.', 'Box ends in x: <b>boxes</b>.'),
    B('The shelves were full of buns.', BP, 'Shelf ends in f: <b>shelves</b>.', ['shelfs', 'shelf'], { show: sh('The ___ were full of buns. (shelf)') }),
    Sp('wolves', SPL, 'The ___ howled at night.', 'Wolf ends in f: <b>wolves</b>.'),
    P('How many words change to ves?', sh('leaf, box, knife, plum, half'), ['2 words', '3 words', '4 words'], 1, 'Leaf, knife and half: three. Box adds es. Plum adds s.'),
    P(PL('leaf'), 'In the fall, the ___ turn red.', ['leafs', 'leaves', 'leafes'], 1, 'Leaf ends in f: <b>leaves</b>.', { hint: 'Leaf ends in f. What does f change to?' })
  ],
  big: { label: 'The snack stand sign', pic: '/pics/g1-snack-p5.webp', alt: 'Three boys look up at the snack stand where Abba and Zeidy smile over baskets of plums and challah',
    lines: ['<b>Eli wrote a sign for the stand.</b>', 'Some plurals are spelled wrong. Fix them.'],
    steps: [
      T('Challah loafs, plum halfs, cherrys and buns! Bring your lunchs!', ['loafs', 'halfs', 'cherrys', 'lunchs'], 'Tap the 4 plurals spelled wrong.', '<b>Loaves, halves, cherries, lunches</b>. Buns is right.', { pay: 'All four!' }),
      B('Challah loaves!', 'Fix it. Loaf ends in f.', 'F to v: <b>Challah loaves!</b>', ['loafs'], { from: 'Challah loafs!', to: 'Challah loaves!' }),
      B('Plum halves!', 'Fix it. Half ends in f.', 'F to v: <b>Plum halves!</b>', ['halfs'], { from: 'Plum halfs!', to: 'Plum halves!' }),
      B('Fresh cherries!', 'Fix it. R comes before y.', 'Y to i, add es: <b>Fresh cherries!</b>', ['cherrys'], { from: 'Fresh cherrys!', to: 'Fresh cherries!' }),
      B('Bring your lunches!', 'Fix it. Lunch ends in ch.', 'Add es: <b>Bring your lunches!</b>', ['lunchs'], { from: 'Bring your lunchs!', to: 'Bring your lunches!' })
    ] },
  oops: { who: 'Chaim', say: 'Chaim wrote about the stand. What went wrong?', wrote: 'We cut the buns in <b>halfs</b>.',
    opts: ['Half ends in f. F turns to v: halves.', 'It needs ies: halfies.', 'Buns should be bunes.'], right: 0,
    why: 'Half ends in f. Change f to v, add es: <b>We cut the buns in halves.</b>', pay: 'Halves!',
    fix: B('We cut the buns in halves.', 'Fix it. Build it.', 'F to v: <b>halves</b>.', ['halfs'], { show: fixit('We cut the buns in halfs.') }) },
  mixed: [
    P(PL('goose'), '', ['geese', 'gooses', 'geeses'], 0, 'Goose changes inside: <b>geese</b>.'),
    P('Which group word fits?', sh('A ___ of cows ate grass by the stand.'), ['class', 'herd', 'team'], 1, 'A group of cows is a <b>herd</b>.'),
    P('Which end mark fits?', '<p class="spsent">Eli asks:<br><b>Who wants a plum___</b></p>', ['.', '?', '!'], 1, 'It asks. A question mark.'),
    P('Which noun is abstract?', sh('The boys felt joy at the stand.'), ['joy', 'boys', 'stand'], 0, 'You cannot touch <b>joy</b>. It is a feeling.')
  ],
  check: [
    P(PL('leaf'), 'The ___ fell from the tree.', ['leafs', 'leafes', 'leaves'], 2, 'Leaf ends in f: <b>leaves</b>.'),
    P(DO('fox'), '', [S1, ES, VES], 1, 'Fox ends in x: <b>foxes</b>.'),
    Sp('knives', SPL, 'Put the ___ on the table.', 'Knife ends in fe: <b>knives</b>.'),
    P(DO('cherry'), '', [IES, VES, S1], 0, 'R before y: <b>cherries</b>.'),
    W('How do you make shelf plural? Who\'s right?', sh('Abba built two ___.'), ['Dovid', 'Shelfs. Just add s.'], ['Avi', 'Shelfies. Add ies.'], 2, 'Shelf ends in f: <b>shelves</b>.', { c: ['Chaim', 'Shelves. F turns to v.'] }),
    F('Tap every word that changes to ves.', ['half', 'bun', 'wolf', 'dish', 'life'], ['half', 'wolf', 'life'], 'Half, wolf and life: <b>halves, wolves, lives</b>.'),
    P(DO('plum'), '', [VES, ES, S1], 2, 'Plum ends in m: just add s. <b>Plums</b>.'),
    B('The calves drank milk.', BP, 'Calf ends in f: <b>calves</b>.', ['calfs', 'calf'], { show: sh('The ___ drank milk. (calf)') }),
    P(PL('lunch'), 'We packed two ___ for the trip.', ['lunchs', 'lunches', 'lunchies'], 1, 'Lunch ends in ch: <b>lunches</b>.'),
    So('How do you make it plural?', [VES, IES, ES], [['loaf', 0], ['baby', 1], ['box', 2], ['knife', 0]], 'F and fe: loaves, knives. B before y: babies. X: boxes.'),
    P(DO('half'), '', [ES, IES, VES], 2, 'Half ends in f: <b>halves</b>.'),
    Sp('loaves', SPL, 'Zeidy baked two ___.', 'Loaf ends in f: <b>loaves</b>.')
  ],
  done: { say: 'I can spell plurals!', pic: '/pics/g1-snack-p8.webp', alt: 'A crowd of happy boys eat plums and buns at the snack stand',
    made: 'The snack stand sign', home: 'Find three things at home. Spell the plural of each.' }
});
